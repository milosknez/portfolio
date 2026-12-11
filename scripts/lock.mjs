#!/usr/bin/env node
// Locks and unlocks case study pages.
//
// A locked page is one encrypted file in public/locked/<slug>.bin. The site shows a
// password field for it and decrypts the file in the visitor's browser, so the text
// and pictures of a locked page are never readable in this repository or on the server.
//
//   CASE_PASSWORD=... node scripts/lock.mjs pack   page.json  public/locked/<slug>.bin
//   CASE_PASSWORD=... node scripts/lock.mjs unpack public/locked/<slug>.bin  page.json
//   CASE_PASSWORD=... node scripts/lock.mjs open   <slug>     make the page public
//
// page.json is { "title": "...", "html": "..." }. The password is never stored here:
// pass it in the CASE_PASSWORD environment variable.
//
// File layout: "MKC1" | iterations (uint32) | salt (16 bytes) | iv (12 bytes) | AES-256-GCM data.
// The key comes from the password through PBKDF2-SHA256.

import { webcrypto as crypto } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const MAGIC = 'MKC1';
const ITERATIONS = 600_000;

/** Same rule as the page: spaces removed, letters upper-cased. */
const normalise = (password) => password.replace(/\s+/g, '').toUpperCase();

async function keyFrom(password, salt, iterations) {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(normalise(password)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

export async function pack(text, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await keyFrom(password, salt, ITERATIONS);
  const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text)));
  const head = new Uint8Array(8);
  head.set(new TextEncoder().encode(MAGIC));
  new DataView(head.buffer).setUint32(4, ITERATIONS);
  return Buffer.concat([head, salt, iv, data]);
}

export async function unpack(bytes, password) {
  if (new TextDecoder().decode(bytes.subarray(0, 4)) !== MAGIC) throw new Error('Not a locked page file.');
  const iterations = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(4);
  const key = await keyFrom(password, bytes.subarray(8, 24), iterations);
  try {
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.subarray(24, 36) }, key, bytes.subarray(36));
    return new TextDecoder().decode(plain);
  } catch {
    throw new Error('Wrong password.');
  }
}

async function main() {
  const [command, a, b] = process.argv.slice(2);
  const password = process.env.CASE_PASSWORD;
  if (!password) throw new Error('Set the CASE_PASSWORD environment variable.');

  if (command === 'pack' && a && b) {
    const text = readFileSync(a, 'utf8');
    JSON.parse(text);
    mkdirSync(dirname(b), { recursive: true });
    writeFileSync(b, await pack(text, password));
    console.log(`locked ${a} -> ${b}`);
  } else if (command === 'unpack' && a && b) {
    writeFileSync(b, await unpack(readFileSync(a), password));
    console.log(`unlocked ${a} -> ${b}`);
  } else if (command === 'open' && a) {
    const locked = `public/locked/${a}.bin`;
    const text = await unpack(readFileSync(locked), password);
    mkdirSync('src/cases', { recursive: true });
    writeFileSync(`src/cases/${a}.json`, text);
    rmSync(locked);
    console.log(`${a} is now a public page: src/cases/${a}.json written, ${locked} removed. Commit and push.`);
  } else {
    throw new Error('Usage: lock.mjs pack <page.json> <file.bin> | unpack <file.bin> <page.json> | open <slug>');
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}

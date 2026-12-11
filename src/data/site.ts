// All copy and links for the site live in this file.
// Change text here, push to GitHub, and Cloudflare rebuilds the site.

import type { ImageMetadata } from 'astro';
import perrin from '../assets/work/perrin.jpg';
import fibro from '../assets/work/fibro.jpg';
import echo from '../assets/work/echo.jpg';

export const site = {
  url: 'https://milosknezevic.dev',
  name: 'Milos Knezevic',
  nameNative: 'Miloš Knežević',
  title: 'Miloš Knežević · Senior Webflow Developer for Fintech, Investment & SaaS',
  description:
    'Webflow developer for teams whose site has a job to do. I build the site and the automations behind it: onboarding, payments, member areas and CRM syncs.',
  email: 'hello@milosknezevic.dev',
  calLink: 'milos-knezevic-glhptz/15min',
  calUrl: 'https://cal.com/milos-knezevic-glhptz/15min',
  // The PDF sits in public/. Replace that file to update the CV.
  cvUrl: '/Milos-Knezevic-CV.pdf',
  links: {
    upwork: 'https://www.upwork.com/freelancers/~01d069dcfef39f5cbd',
    linkedin: 'https://www.linkedin.com/in/knezevic-milos/',
    marketplace: 'https://webflow.com/templates/designers/milos-knezevic',
    x: 'https://x.com/DesignByMilos',
  },
};

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
];

export const hero = {
  words: ['Design.', 'Build.', 'Automate.'],
  sub: 'Webflow developer for teams whose site has a job to do. I build the site and the automations behind it: onboarding flows, payments, member areas and CRM syncs.',
  primary: 'Book a 15-min call',
  secondary: 'See selected work',
  stats: [
    { value: '10+', label: 'Years in the craft' },
    { value: '1k+', label: 'Marketplace template sales' },
    { value: '120+', label: 'Sites shipped worldwide' },
    { value: '100%', label: 'Job Success on Upwork, Top Rated' },
  ],
};

export interface Client {
  /** Used as the image alt text. */
  name: string;
  src: string;
  /** Pixel size of the file, so the browser reserves the right space. */
  width: number;
  height: number;
  href?: string;
}

// The logo files still live in the old Webflow project and are loaded from there.
// To host one here instead: put the file in src/assets/clients/, import it at the
// top of this file and use `src: imported.src` with its real width and height.
const WEBFLOW_ASSETS = 'https://cdn.prod.website-files.com/5f3d870903f5a850e171923e/';

export const clients: Client[] = [
  {
    name: 'DoorLoop',
    src: `${WEBFLOW_ASSETS}6a4a4bead30e0dd535455422_client-logo-doorloop.png`,
    width: 128,
    height: 33,
    href: 'https://www.doorloop.com',
  },
  {
    name: 'Common Ideas',
    src: `${WEBFLOW_ASSETS}6a4a4bf6be53daa1c7b52b6a_client-logo-common-ideas.png`,
    width: 108,
    height: 46,
    href: 'https://common-ideas.com',
  },
  {
    name: 'PropTech Partners',
    src: `${WEBFLOW_ASSETS}6a4a4bf4a4873ec6183fab6b_client-logo-proptech.png`,
    width: 145,
    height: 41,
    href: 'https://proptechpartners.nl',
  },
  {
    name: 'FullFabric',
    src: `${WEBFLOW_ASSETS}6a4a4be8d0e0f799d7c6e5b2_client-logo-1.png`,
    width: 143,
    height: 24,
  },
  {
    name: 'Client logo',
    src: `${WEBFLOW_ASSETS}6a4a4bec8a1508d3ea1a750e_client-logo-astronaut.png`,
    width: 91,
    height: 73,
  },
  {
    name: 'barista',
    src: `${WEBFLOW_ASSETS}6a4a4bf1041c2a759cd3a9a5_client-logo-barista.png`,
    width: 106,
    height: 32,
  },
  {
    name: 'Glizzy',
    src: `${WEBFLOW_ASSETS}6a4a4bf867feb6e78c2cd31a_client-logo-glizzy.png`,
    width: 180,
    height: 69,
  },
  {
    name: 'Perrin Court Capital',
    src: `${WEBFLOW_ASSETS}6a4a4bfad56fec789164491c_client-logo-wordmark.png`,
    width: 208,
    height: 33,
  },
];

export type GlyphName =
  | 'figma'
  | 'layout'
  | 'flow'
  | 'card'
  | 'wrench'
  | 'tag'
  | 'chat'
  | 'pen'
  | 'code'
  | 'check';

export interface Service {
  icon: GlyphName;
  title: string;
  text: string;
  /** Where a visitor can see this service in real work. Shown as "Example: <label>". */
  example: { label: string; href: string };
}

export const services: { title: string; note: [string, string]; items: Service[] } = {
  title: 'What I do',
  note: ['Most Webflow sites stop at looking good.', 'Yours should also do the work.'],
  items: [
    {
      icon: 'figma',
      title: 'Figma to Webflow',
      text: 'Your Figma file, built 1:1 on Client-First or Lumos. I flag anything that will fight the browser before the build starts, so the live site matches the design.',
      example: { label: 'Echo Technology', href: '#work-echo-technology' },
    },
    {
      icon: 'layout',
      title: 'Design & build',
      text: 'No design yet? I design the site and build it, with clean structure and a CMS your team can edit, so new pages don’t need a developer.',
      example: { label: 'The Fibromyalgia Clinic', href: '#work-the-fibromyalgia-clinic' },
    },
    {
      icon: 'flow',
      title: 'Automations & integrations',
      text: 'Forms, e-signatures and CRM syncs wired together with Make or Zapier, so nobody copies data by hand.',
      example: { label: 'Perrin Court Capital', href: '#work-perrin-court-capital' },
    },
    {
      icon: 'card',
      title: 'Member areas & payments',
      text: 'Memberstack accounts, paid plans and Stripe wired into the site, so sign-ups, renewals and access run without manual work.',
      example: { label: 'on request', href: '#contact' },
    },
    {
      icon: 'wrench',
      title: 'Fixes & takeovers',
      text: 'Inherited a site someone else built? I audit the structure, CMS and automations, then fix what is fragile without breaking the live site.',
      example: { label: 'on request', href: '#contact' },
    },
    {
      icon: 'tag',
      title: 'White-label for agencies',
      text: 'I work as your Webflow lead, in your workspace and under your brand, so you can take on more builds without hiring.',
      example: { label: 'two years with Devolfs', href: '#testimonials' },
    },
  ],
};

export interface Project {
  /** Also the address of the case study page: /work/<slug>/ */
  slug: string;
  name: string;
  meta: string;
  blurb: string;
  tags: string;
  /** Card color. tone-2 is kept free for the next project in the stack. */
  tone: 'tone-1' | 'tone-2' | 'tone-3' | 'tone-blue';
  image: ImageMetadata;
  alt: string;
  /** The card button while the case study page is still locked. */
  cta: { label: string; href: string; external: boolean };
}

export const work = {
  title: 'Selected work',
  caseLabel: 'View case study',
  askTitle: 'Have something similar in mind?',
  nda: 'More work is under NDA. Happy to walk you through it on a call.',
  askButton: 'Book a 15-min call',
};

export const projects: Project[] = [
  {
    slug: 'perrin-court-capital',
    name: 'Perrin Court Capital',
    meta: 'Investment firm, UK, 2026',
    blurb:
      '78 fields turned into one guided onboarding flow, signed in DocuSign and sent to the team through Make.',
    tags: 'Design, Webflow, Make, DocuSign',
    tone: 'tone-1',
    image: perrin,
    alt: 'Perrin Court Capital investor onboarding form',
    cta: { label: 'What the client said', href: '#testimonials', external: false },
  },
  {
    slug: 'the-fibromyalgia-clinic',
    name: 'The Fibromyalgia Clinic',
    meta: 'Private clinic, UK, 2026',
    blurb: 'Brand, design and build for a private clinic, with booking through PracticeHub.',
    tags: 'Branding, Design, Webflow',
    tone: 'tone-3',
    image: fibro,
    alt: 'The Fibromyalgia Clinic homepage',
    cta: { label: 'Visit live site', href: 'https://www.thefibromyalgiaclinic.co.uk/', external: true },
  },
  {
    slug: 'echo-technology',
    name: 'Echo Technology',
    meta: 'Salesforce consulting partner, 2024',
    blurb: 'Full Webflow build for a Salesforce consulting partner, four service lines in one CMS.',
    tags: 'Webflow, CMS, Interactions',
    tone: 'tone-blue',
    image: echo,
    alt: 'Echo Technology homepage',
    cta: { label: 'Visit live site', href: 'https://www.echots.com/', external: true },
  },
];

export const testimonials = {
  main: {
    lead: 'Milos created a seamless investor onboarding workflow for Perrin Court Capital. He was able to integrate Webflow with DocuSign and quickly responded to any requested amendments.',
    rest: 'Our investor onboarding process is now automated thanks to Milos. He has made a cumbersome process seamless and saved the team hours of time.',
    name: 'Jonathan Sherman',
    company: 'Perrin Court Capital',
    initials: 'JS',
  },
  more: [
    {
      text: 'He built the CMS, handled publishing, and matched the design 1:1 with impressive attention to detail.',
      name: 'Leonardo Susnja',
      company: 'Devolfs',
    },
    {
      text: 'He consistently delivered high-quality work on time and with great attention to detail.',
      name: 'Ivan Silva',
      company: 'FullFabric',
    },
    {
      text: 'He handled the entire process, from design to technical launch, with zero drama and high efficiency.',
      name: 'Rachid Hassout',
      company: 'GIAS Institute',
    },
  ],
};

export const process = {
  title: 'How I work',
  note: 'Four steps, one fixed price.',
  steps: [
    {
      icon: 'chat' as GlyphName,
      title: 'Discovery call',
      time: '1-2 days',
      text: 'A short call and a look at your current site and tools. I map what the site needs to do, which tools it has to talk to, and what can go wrong.',
      output: 'Scope & fixed quote in writing',
    },
    {
      icon: 'pen' as GlyphName,
      title: 'Design or design review',
      time: '3-5 days',
      text: 'I design the site, or go through your Figma and mark what has to change before it can be built well.',
      output: 'Approved design',
    },
    {
      icon: 'code' as GlyphName,
      title: 'Build & automations',
      time: '2-5 weeks',
      text: 'Clean Webflow structure, CMS, forms and integrations, each automation tested with real data.',
      output: 'Staging site & review calls',
    },
    {
      icon: 'check' as GlyphName,
      title: 'Launch & handover',
      time: '1 week +',
      text: 'QA, go-live and a handover your team can actually use. Thirty days of fixes included.',
      output: 'Live site, documented',
    },
  ],
};

export const about = {
  title: 'About',
  lead: 'I’m Milos. I build the sites where',
  leadAccent: 'the form, the payment or the member area matters as much as the design.',
  text: 'Ten years in web design, six of them in Webflow. I spent two years building Webflow sites for the agency Devolfs and worked part-time at DoorLoop, a US property SaaS, alongside my own clients. I also sell templates on the Webflow Marketplace, with 1k+ sales so far.',
  facts: [
    { value: 'Belgrade', label: 'Based here, CET hours' },
    { value: 'UK, EU, US', label: 'Where my clients are' },
    { value: '2 at a time', label: 'Builds I take on' },
  ],
  portraitAlt: 'Portrait of Milos Knezevic',
  experienceLabel: 'Where I’ve worked',
  cvLabel: 'Download CV',
  experience: [
    { years: '2019-now', company: 'Independent', role: 'Senior Webflow Developer' },
    { years: '2024-2026', company: 'Devolfs', role: 'Webflow Lead, freelance' },
    { years: '2023-2024', company: 'DoorLoop', role: 'Webflow Developer and UI Designer, part-time' },
    { years: '2017-2019', company: 'Rip Bull Networks, MadeTight', role: 'UI/UX Designer' },
  ],
};

export const faq = {
  title: 'FAQs',
  note: ['Straight answers to the things', 'clients ask before we start.'],
  items: [
    {
      q: 'What does a project cost?',
      a: 'A fixed price, agreed before work starts. You get the exact number after one scoping call, and it only changes if the scope does. No hourly meter running in the background.',
    },
    {
      q: 'How long does it take?',
      a: 'Most builds go live two to five weeks after the design is approved. A plain marketing site sits at the short end. Integrations, member areas or heavy animation add time. You get a real timeline up front.',
    },
    {
      q: 'Can you fix the automations we already have?',
      a: 'Yes. I audit your Zapier or Make setup, tell you what is fragile or insecure, and rebuild what needs it without breaking the live site.',
    },
    {
      q: 'We already have a design. Can you build it?',
      a: 'Yes. Figma to Webflow is about half my work. I build what is designed and flag anything that will cause problems before it does.',
    },
    {
      q: 'What happens after launch?',
      a: 'You own everything: the Webflow project, the domain, the content and the automation accounts. Your team can edit the site without me. Ongoing support is optional, with no lock-in.',
    },
  ],
};

export const contact = {
  title: 'Let’s build.',
  sub: '15 minutes, no preparation needed. Tell me what the site should do and I’ll tell you honestly if I’m the right fit.',
  fitLabel: 'A good fit',
  fit: [
    'Fintech, investment and SaaS teams whose site has to do something: onboarding, payments, member areas.',
    'Teams with a live Webflow site and automations that grew messy.',
    'Agencies that need a senior Webflow developer under their own brand.',
  ],
  calTitle: 'Book a 15-minute call',
  calText: 'The calendar loads here. You can also open the booking page directly.',
  calButton: 'Open booking page',
};

export const footer = {
  label: 'Get in touch',
  line: 'Milos Knezevic, Webflow developer, Belgrade',
  fine: 'Hand-coded in Belgrade. Client sites built in Webflow.',
  links: [
    { label: 'Upwork', href: site.links.upwork },
    { label: 'LinkedIn', href: site.links.linkedin },
    { label: 'Webflow Marketplace', href: site.links.marketplace },
    { label: 'CV', href: site.cvUrl },
  ],
};

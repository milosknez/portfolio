// /llms.txt: a plain-text summary of the site for AI assistants (format: llmstxt.org).
// It is built from the same data file as the page, so the two never drift apart.
import type { APIRoute } from 'astro';
import { site, hero, services, projects, process, about, faq } from '../data/site';

export const GET: APIRoute = () => {
  const home = `${site.url}/`;

  const lines = [
    `# ${site.name}`,
    '',
    `> ${hero.sub}`,
    '',
    `${site.name} (${site.nameNative}) is a senior Webflow developer based in Belgrade, Serbia. He works with clients in the UK, EU and US.`,
    '',
    'Services:',
    '',
    ...services.items.map((item) => `- ${item.title}: ${item.text}`),
    '',
    'How a project runs:',
    '',
    ...process.steps.map(
      (step, i) => `${i + 1}. ${step.title} (${step.time}): ${step.text} Result: ${step.output}.`,
    ),
    '',
    'Facts:',
    '',
    ...hero.stats.map((stat) => `- ${stat.value}: ${stat.label}`),
    ...about.experience.map((job) => `- ${job.years}: ${job.role}, ${job.company}`),
    '',
    'Common questions:',
    '',
    ...faq.items.map((item) => `- ${item.q} ${item.a}`),
    '',
    '## Site',
    '',
    `- [Homepage](${home}): services, selected work, process, FAQs and the booking calendar`,
    '',
    '## Selected work',
    '',
    ...projects.map(
      (project) =>
        `- [${project.name}](${project.cta.external ? project.cta.href : `${home}#work`}): ${project.meta}. ${project.blurb}`,
    ),
    '',
    '## Contact',
    '',
    `- [Book a 15-minute call](${site.calUrl}): the fastest way to start a project`,
    `- [Email](mailto:${site.email}): ${site.email}`,
    `- [Upwork profile](${site.links.upwork}): Top Rated, 100% Job Success`,
    `- [LinkedIn](${site.links.linkedin})`,
    `- [Webflow Marketplace templates](${site.links.marketplace})`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

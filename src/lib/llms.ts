import { LANES } from '@/content/lanes';
import { PROJECTS, projectName } from '@/content/projects';
import { SITE } from '@/content/site';
import type { Project } from '@/content/types';
import { absoluteUrl, homeHref, projectHref } from './paths';

const STATUS_NOTE = {
  live: 'live site',
  concept: 'self-initiated concept for a fictional business, not a client',
  demo: 'working demo with sample data',
} as const;

function line(p: Project): string {
  const note = p.type === 'public' ? STATUS_NOTE[p.status] : 'internal client system, client not named';
  const text = p.type === 'public' ? p.desc.en : p.goal.en;
  return `- [${projectName(p, 'en')}](${absoluteUrl(projectHref(p.slug, 'en'))}): ${p.kind.en} (${note}). ${text} Built with ${p.stack.join(', ')}.`;
}

/** Plain-text summary for AI assistants, served at /llms.txt. */
export function llmsText(): string {
  const pub = PROJECTS.filter((p) => p.type === 'public');
  const internal = PROJECTS.filter((p) => p.type === 'internal');
  return [
    `# ${SITE.name}`,
    '',
    `> Freelance software and infrastructure developer based in ${SITE.place}, ${SITE.region}, Malaysia. Builds websites and business systems, writes integration middleware in Go, and sets up and monitors the servers and virtual machines they run on.`,
    '',
    `- English site: ${absoluteUrl(homeHref('en'))}`,
    `- Malay site: ${absoluteUrl(homeHref('ms'))}`,
    `- WhatsApp: https://wa.me/${SITE.whatsapp}`,
    `- Email: ${SITE.email}`,
    `- GitHub: ${SITE.github}`,
    `- LinkedIn: ${SITE.linkedin}`,
    '',
    '## What he does',
    '',
    ...LANES.map((l) => `- ${l.name.en}: ${l.line.en} Tools: ${l.tools.replace(/ · /g, ', ')}.`),
    '',
    '## Work you can open',
    '',
    ...pub.map(line),
    '',
    '## Internal systems',
    '',
    ...internal.map(line),
    '',
  ].join('\n');
}

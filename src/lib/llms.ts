import { ASSISTANTS } from '@/content/assistants';
import { FAQ } from '@/content/faq';
import { LANES } from '@/content/lanes';
import { PROJECTS, projectName } from '@/content/projects';
import { SITE } from '@/content/site';
import type { Project } from '@/content/types';
import { absoluteUrl, homeHref, projectHref } from './paths';

function line(p: Project): string {
  const note = p.type === 'public' ? ASSISTANTS.status[p.status] : ASSISTANTS.internal;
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
    `> ${ASSISTANTS.summary}`,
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
    '## Questions',
    '',
    ...FAQ.flatMap((f) => [`### ${f.q.en}`, '', f.a.en, '']),
  ].join('\n');
}

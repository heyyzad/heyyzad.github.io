import { ArrowUpRight } from '@/components/icons';
import { WaButton } from '@/components/shell/WaButton';
import { projectName } from '@/content/projects';
import type { Locale, Project } from '@/content/types';
import { UI } from '@/content/ui';
import { projectHref } from '@/lib/paths';
import { CloseLink } from './CloseLink';
import { DeviceSwitch } from './DeviceSwitch';
import { Prefs } from './Prefs';

/** What the address field says: the site's address, or what kind of internal system this is. */
function address(p: Project, locale: Locale): string {
  if (p.type === 'internal') return (p.screens ? UI.privUrlShots : UI.privUrl)[locale];
  return typeof p.url === 'string' ? p.url : p.url[locale];
}

/** Top strip of a project page: Close, the address, the capture's device switch and live link, language, theme and WhatsApp. */
export function ProjectStrip({ project: p, locale, home }: { project: Project; locale: Locale; home: string }) {
  return (
    <div className="v-bar">
      <CloseLink home={home} label={UI.close[locale]} />
      <span className="v-url">
        <i className="dot" data-st={p.type === 'public' ? p.status : 'priv'} />
        <span>{address(p, locale)}</span>
      </span>
      {p.type === 'public' && (
        <DeviceSwitch label={UI.screenSize[locale]} names={{ d: UI.devDesktop[locale], m: UI.devPhone[locale] }} />
      )}
      {p.type === 'public' && p.link && (
        <a className="v-live" href={p.link} target="_blank" rel="noopener">
          <span>{UI.liveSite[locale]}</span>
          <ArrowUpRight size={16} />
        </a>
      )}
      <Prefs locale={locale} path={projectHref(p.slug, locale)} place="strip" />
      <WaButton locale={locale} size="compact" project={projectName(p, locale)} />
    </div>
  );
}

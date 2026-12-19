import type { Metadata } from 'next';
import { ArrowUpRight } from '@/components/icons';
import { Document } from '@/components/shell/Document';
import { SITE } from '@/content/site';
import { UI } from '@/content/ui';
import { homeHref, siteHref } from '@/lib/paths';

// Next marks not-found pages noindex itself.
export const metadata: Metadata = { title: `${UI.nfTitle.en} | ${SITE.name}` };

/**
 * One page for every missing address in either language (GitHub Pages serves
 * a single 404.html), so it says so in both. Plain links: the home pages sit
 * under other root layouts, which load as full pages anyway.
 */
export default function GlobalNotFound() {
  return (
    <Document locale="en" notFound>
      <main className="nf">
        <p className="nf-code">404 · {SITE.name}</p>
        <h1>{UI.nfTitle.en}</h1>
        <p>{UI.nfText.en}</p>
        <div lang="ms" className="nf-ms">
          <h2>{UI.nfTitle.ms}</h2>
          <p>{UI.nfText.ms}</p>
        </div>
        <div className="nf-links">
          <a className="btn" href={siteHref(homeHref('en'))}>
            <span>{UI.nfHome.en}</span>
            <ArrowUpRight size={18} />
          </a>
          <a className="btn ghost" href={siteHref(homeHref('ms'))} lang="ms">
            <span>{UI.nfHome.ms}</span>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </main>
    </Document>
  );
}

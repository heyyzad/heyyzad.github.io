import { inlineJson } from '@/lib/inline-json';

/** Structured data for search engines (escaped by inlineJson, so it cannot close the script tag). */
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: inlineJson(data) }} />;
}

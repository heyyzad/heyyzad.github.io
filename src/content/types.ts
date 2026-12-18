export type Locale = 'en' | 'ms';
export const LOCALES: readonly Locale[] = ['en', 'ms'];

/** A string in both languages. */
export type L10n = { en: string; ms: string };

export type LaneId = 'web' | 'sys' | 'link' | 'infra';
export type Lane = { id: LaneId; name: L10n; line: L10n; tools: string };

export type Status = 'live' | 'concept' | 'demo';

/** One page capture cut into tall slices; h is the slice height in CSS pixels. */
export type Strip = { files: { f: string; h: number }[]; cut: boolean };

type ProjectBase = {
  /** The mockup's id, kept so old links like /#care still forward. */
  key: string;
  slug: string;
  lane: LaneId;
  name: string | L10n;
  kind: L10n;
  goal: L10n;
  role: L10n;
  why?: L10n;
  stack: string[];
  skills: L10n[];
  facts: L10n[];
  extra?: L10n[];
};

export type PublicProject = ProjectBase & {
  type: 'public';
  status: Status;
  tint: string;
  /** Address shown in the capture's top bar. */
  url: string | L10n;
  /** Live site, where there is one. */
  link?: string;
  desc: L10n;
  pictures: { card: string; wide: string };
  /** Page captures: d is the desktop view (1440 wide), m the phone view (390 wide). */
  pages: { key: string; label: L10n; d: Strip; m: Strip }[];
};

export type Screen = { f: string; w: number; h: number; dev: 'd' | 'm'; cap: L10n };

export type InternalProject = ProjectBase & {
  type: 'internal';
  flow: { t: L10n; d: L10n }[];
  /** Interactive part: the two-server demo or a sample alert. */
  vis?: 'vm' | 'alert';
  screens?: Screen[];
  run?: string[];
  runNote?: L10n;
};

export type Project = PublicProject | InternalProject;

export type Faq = { q: L10n; a: L10n };

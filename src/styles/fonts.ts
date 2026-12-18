import { Geist, Geist_Mono, Sofia_Sans_Extra_Condensed } from 'next/font/google';

// Downloaded at build time and served from the site itself, never from Google.
const display = Sofia_Sans_Extra_Condensed({ weight: ['800', '900'], subsets: ['latin'], variable: '--face-display' });
const text = Geist({ weight: ['400', '500', '600'], subsets: ['latin'], variable: '--face-text' });
const mono = Geist_Mono({ weight: ['400', '500'], subsets: ['latin'], variable: '--face-mono' });

/** Class names that define --face-display, --face-text and --face-mono. */
export const fontVariables = [display.variable, text.variable, mono.variable].join(' ');

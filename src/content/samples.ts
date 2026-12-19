// The server monitor's real message format, with made-up values. Kept in
// English, as the alerts are sent.

export const SAMPLE_ALERT = {
  chat: 'Server alerts',
  problem: {
    head: '\u{1F534} CRITICAL: Disk almost full: web-01',
    body: '\nServer: web-01 · 14 Dec 2026, 09:35\n\n• Used: 91% of 160 GB\n• Threshold: 85%',
    time: '09:35',
  },
  resolved: {
    head: '\u2705 RESOLVED: Disk almost full: web-01',
    body: '\nServer: web-01 · 14 Dec 2026, 10:10\n\n• Duration: 35 min',
    time: '10:10',
  },
} as const;

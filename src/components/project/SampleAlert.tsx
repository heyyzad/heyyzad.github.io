/** The server monitor's real message format, with made-up values. Kept in English, as the alerts are sent. */
export function SampleAlert({ note }: { note: string }) {
  return (
    <>
      <div className="tg">
        <div className="tg-h">Server alerts</div>
        <p className="tg-m">
          <b>{'\u{1F534} CRITICAL: Disk almost full: web-01'}</b>
          {'\nServer: web-01 · 14 Dec 2026, 09:35\n\n• Used: 91% of 160 GB\n• Threshold: 85%'}
          <small>09:35</small>
        </p>
        <p className="tg-m ok">
          <b>{'\u2705 RESOLVED: Disk almost full: web-01'}</b>
          {'\nServer: web-01 · 14 Dec 2026, 10:10\n\n• Duration: 35 min'}
          <small>10:10</small>
        </p>
      </div>
      <p className="tg-note">{note}</p>
    </>
  );
}

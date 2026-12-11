// Hero artifact: a hand-off schematic drawn like a field P&ID sheet. A vessel (asset) feeds a pump and a valve
// (risk points) up to a flanged hand-off (acceptance); hang tags A–C match the REV table rows. Decorative only:
// no plant, reading or result is claimed.
export function FieldSchematic() {
  return (
    <div className="artifact artifact-fieldmanual fs-art" aria-hidden="true">
      <svg viewBox="0 0 480 330" focusable="false">
        <defs>
          <pattern id="fs-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" className="fs-hatch-line" />
          </pattern>
        </defs>
        {/* ground line */}
        <line x1="16" y1="284" x2="464" y2="284" className="fs-ink" />
        <rect x="16" y="284" width="448" height="10" fill="url(#fs-hatch)" />

        {/* vessel = ASSET */}
        <path d="M44 96 Q44 70 76 70 Q108 70 108 96 L108 252 Q108 276 76 276 Q44 276 44 252 Z" className="fs-ink fs-panel" />
        <line x1="44" y1="170" x2="108" y2="170" className="fs-dash" />
        <path d="M44 170 L108 170 L108 252 Q108 276 76 276 Q44 276 44 252 Z" fill="url(#fs-hatch)" />
        <line x1="60" y1="276" x2="56" y2="284" className="fs-ink" /><line x1="92" y1="276" x2="96" y2="284" className="fs-ink" />
        <text x="76" y="128" className="fs-label" textAnchor="middle">ASSET</text>

        {/* pipe vessel -> pump */}
        <polyline points="108,236 168,236" className="fs-pipe" />
        <path d="M134 231 l8 5 -8 5 z" className="fs-arrow" />
        {/* pump */}
        <circle cx="186" cy="236" r="18" className="fs-ink fs-panel" />
        <path d="M176 226 L200 236 L176 246 Z" className="fs-ink fs-fill-ink" />
        <polyline points="204,236 252,236" className="fs-pipe" />

        {/* valve = RISK */}
        <path d="M252 224 L252 248 L276 236 Z M300 224 L300 248 L276 236 Z" className="fs-ink fs-fill-accent" />
        <line x1="276" y1="236" x2="276" y2="214" className="fs-ink" /><rect x="266" y="206" width="20" height="8" className="fs-ink fs-panel" />
        <text x="276" y="268" className="fs-label" textAnchor="middle">RISK</text>
        <polyline points="300,236 340,236 340,150 380,150" className="fs-pipe" />
        <path d="M335 196 l5 -8 5 8 z" className="fs-arrow" />

        {/* instrument bubbles + gauge */}
        <line x1="216" y1="236" x2="216" y2="176" className="fs-dash" />
        <circle cx="216" cy="160" r="16" className="fs-ink fs-panel" /><line x1="200" y1="160" x2="232" y2="160" className="fs-ink" />
        <text x="216" y="155" className="fs-tag" textAnchor="middle">FT</text>
        <line x1="340" y1="150" x2="340" y2="112" className="fs-ink" />
        <circle cx="340" cy="88" r="24" className="fs-ink fs-panel" />
        <path d="M322 96 A20 20 0 0 1 358 96" className="fs-thin" />
        <line x1="340" y1="88" x2="352" y2="74" className="fs-needle" /><circle cx="340" cy="88" r="3" className="fs-fill-ink" />
        <text x="340" y="104" className="fs-tag" textAnchor="middle">PI</text>

        {/* flanged hand-off = ACCEPTANCE */}
        <line x1="380" y1="136" x2="380" y2="164" className="fs-flange" /><line x1="388" y1="136" x2="388" y2="164" className="fs-flange" />
        <polyline points="388,150 420,150" className="fs-pipe" />
        <rect x="420" y="126" width="44" height="48" className="fs-ink fs-panel" />
        <path d="M430 150 l7 7 13 -15" className="fs-check" />
        <text x="464" y="196" className="fs-label" textAnchor="end">ACCEPTANCE</text>

        {/* hang tags A–C */}
        <g className="fs-tagcard" transform="translate(164 268) rotate(-8)"><line x1="10" y1="-10" x2="10" y2="0" className="fs-thin" /><rect x="0" y="0" width="20" height="24" rx="2" /><text x="10" y="17" textAnchor="middle">A</text></g>
        <g className="fs-tagcard" transform="translate(300 170) rotate(6)"><line x1="10" y1="-10" x2="10" y2="0" className="fs-thin" /><rect x="0" y="0" width="20" height="24" rx="2" /><text x="10" y="17" textAnchor="middle">B</text></g>
        <g className="fs-tagcard" transform="translate(430 92) rotate(-5)"><line x1="10" y1="-10" x2="10" y2="0" className="fs-thin" /><rect x="0" y="0" width="20" height="24" rx="2" /><text x="10" y="17" textAnchor="middle">C</text></g>

        {/* FIELD CHECK stamp */}
        <g transform="translate(130 22) rotate(-5)">
          <rect x="0" y="0" width="150" height="46" className="fs-stamp" />
          <rect x="5" y="5" width="140" height="36" className="fs-stamp fs-stamp-thin" />
          <text x="75" y="29" className="fs-stamp-text" textAnchor="middle">FIELD CHECK</text>
        </g>
        <text x="16" y="318" className="fs-foot">HANDOFF MAP — REV A</text>
        <text x="464" y="318" className="fs-foot" textAnchor="end">ASSET / RISK / ACCEPTANCE</text>
      </svg>
    </div>
  );
}

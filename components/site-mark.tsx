// Brand mark: a hex-nut field-check stamp (a tick inside a ring on a nut), drawn in SVG. Decorative only; the site
// name next to it carries the meaning. Replaces the number box every agency site used to share.
export function SiteMark({ className = '' }: Readonly<{ className?: string }>) {
  return (
    <span className={`site-mark ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 48 48" focusable="false">
        <polygon className="mk-nut" points="24,2 43,13 43,35 24,46 5,35 5,13" />
        <circle className="mk-ring" cx="24" cy="24" r="13.5" />
        <path className="mk-tick" d="M17 24.5l5 5 9.5-11" />
      </svg>
    </span>
  );
}

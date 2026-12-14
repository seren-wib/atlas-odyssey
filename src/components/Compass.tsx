// Decorative compass rose from the design draft.
export function Compass({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <g fill="none" stroke="var(--ink-soft)" strokeWidth="1">
        <circle cx="50" cy="50" r="46" />
        <circle cx="50" cy="50" r="42" strokeDasharray="1 3" />
        <circle cx="50" cy="50" r="30" />
        <path d="M50 6 L56 50 L50 94 L44 50 Z" fill="var(--ink)" fillOpacity="0.85" />
        <path d="M6 50 L50 44 L94 50 L50 56 Z" fill="var(--paper)" />
        <path d="M19 19 L52 48 L81 81 L48 52 Z" fill="var(--paper)" opacity="0.9" />
        <path d="M81 19 L52 52 L19 81 L48 48 Z" fill="var(--paper)" opacity="0.9" />
      </g>
      <circle cx="50" cy="50" r="3" fill="var(--accent)" />
      <text x="50" y="4.5" fontSize="7" textAnchor="middle" fill="var(--ink)" className="display">
        N
      </text>
    </svg>
  );
}

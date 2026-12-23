type BrandProps = { compact?: boolean };

export function BrandMark({ compact = false }: BrandProps) {
  return (
    <span className={`brand-mark ${compact ? 'brand-mark--small' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 52 52" fill="none">
        <circle cx="26" cy="26" r="23.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 29.5h4.3l3.8-8.2c.5-1.2 1.6-1.9 2.9-1.9h11.8c1.2 0 2.3.6 3 1.7l4.3 8.4h2.9c1.7 0 3 1.3 3 3v2.2H8.8v-2.2c0-1.7 1.2-3 1.2-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="m17.4 29.5 3.7-7.1h11.4l3.8 7.1H17.4Z" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="16.8" cy="34.5" r="2.6" fill="#0a0a0b" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="36.7" cy="34.5" r="2.6" fill="#0a0a0b" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </span>
  );
}

export default function Brand({ compact = false }: BrandProps) {
  return (
    <a href="#top" className={`brand ${compact ? 'brand--compact' : ''}`} aria-label="Sunshine Detailing — на главную">
      <BrandMark compact={compact} />
      <span className="brand-copy">
        <strong>SUNSHINE</strong>
        <small>DETAILING</small>
      </span>
    </a>
  );
}

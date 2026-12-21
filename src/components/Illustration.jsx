// Education illustration (graduation cap on a stack of books) drawn as an inline SVG.
export default function Illustration() {
  return (
    <svg className="illustration" viewBox="0 0 280 190" role="img" aria-label="Graduation cap on a stack of books">
      {/* leaves */}
      <ellipse cx="38" cy="140" rx="12" ry="32" fill="#3fae7a" transform="rotate(-25 38 140)" />
      <ellipse cx="56" cy="148" rx="9" ry="26" fill="#2c8f61" transform="rotate(10 56 148)" />
      <ellipse cx="248" cy="132" rx="12" ry="34" fill="#3fae7a" transform="rotate(25 248 132)" />
      <ellipse cx="232" cy="146" rx="9" ry="26" fill="#2c8f61" transform="rotate(-10 232 146)" />

      {/* books */}
      <rect x="52" y="140" width="176" height="28" rx="6" fill="#4527a8" />
      <rect x="60" y="146" width="160" height="6" rx="3" fill="#7b5fd9" />
      <rect x="64" y="112" width="152" height="28" rx="6" fill="#3b6fe0" />
      <rect x="72" y="118" width="136" height="6" rx="3" fill="#7da4f5" />
      <rect x="76" y="86" width="128" height="26" rx="6" fill="#7c5ce0" />
      <rect x="84" y="92" width="112" height="6" rx="3" fill="#b9a6f5" />
      <rect x="52" y="164" width="176" height="6" rx="3" fill="#2a1673" />

      {/* graduation cap */}
      <path d="M100 56v22c0 8 18 14 40 14s40-6 40-14V56z" fill="#1d1b4d" />
      <polygon points="140,22 222,50 140,78 58,50" fill="#2b2870" />
      <polygon points="140,22 222,50 140,78 58,50" fill="none" stroke="#3d3a8f" strokeWidth="2" />
      <line x1="140" y1="50" x2="212" y2="60" stroke="#f4b740" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="212" y1="60" x2="212" y2="86" stroke="#f4b740" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="212" cy="90" r="5" fill="#f4b740" />
      <circle cx="140" cy="50" r="4" fill="#f4b740" />
    </svg>
  );
}

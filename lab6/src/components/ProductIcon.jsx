export function ProductIcon({ type, color }) {
  const commonProps = {
    width: 44,
    height: 44,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (type) {
    case 'headphones':
      return (
        <svg {...commonProps}>
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
        </svg>
      );
    case 'keyboard':
      return (
        <svg {...commonProps}>
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" />
        </svg>
      );
    case 'monitor':
      return (
        <svg {...commonProps}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
      );
    case 'hub':
      return (
        <svg {...commonProps}>
          <rect x="4" y="8" width="16" height="8" rx="2" />
          <path d="M8 12h.01M12 12h.01M16 12h.01M12 8V4" />
        </svg>
      );
    case 'mouse':
      return (
        <svg {...commonProps}>
          <rect x="7" y="3" width="10" height="18" rx="5" />
          <path d="M12 7v4" />
        </svg>
      );
    default:
      return (
        <svg {...commonProps}>
          <path d="M4 17h16L17 7H7l-3 10z" />
          <path d="M2 17h20M9 21h6" />
        </svg>
      );
  }
}

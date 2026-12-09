interface VarelionCrestProps {
  className?: string;
  size?: number;
  variant?: 'full' | 'monogram';
  ariaLabel?: string;
}

/**
 * Original custom heraldic shield incorporating an architectural interlocking V monogram.
 * Decorative by default (aria-hidden) when paired with adjacent wordmark text;
 * pass ariaLabel when displayed as standalone meaningful artwork.
 */
export function VarelionCrest({
  className = '',
  size = 48,
  variant = 'full',
  ariaLabel,
}: VarelionCrestProps) {
  const isMeaningful = Boolean(ariaLabel);

  if (variant === 'monogram') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role={isMeaningful ? 'img' : undefined}
        aria-label={ariaLabel}
        aria-hidden={isMeaningful ? undefined : true}
      >
        {ariaLabel && <title>{ariaLabel}</title>}
        <path
          d="M14 15L32 51L50 15"
          stroke="#C5A05B"
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M21.5 15L32 36.5L42.5 15"
          stroke="#EEE9DC"
          strokeWidth="1.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M27.5 15H36.5"
          stroke="#C5A05B"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={Math.round(size * 1.15)}
      viewBox="0 0 80 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={isMeaningful ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={isMeaningful ? undefined : true}
    >
      {ariaLabel && <title>{ariaLabel}</title>}
      {/* Subtle architectural apex diamond */}
      <path
        d="M40 3L43.5 7.5L40 12L36.5 7.5L40 3Z"
        stroke="#C5A05B"
        strokeWidth="1.2"
        fill="#111111"
      />
      {/* Outer heraldic shield */}
      <path
        d="M40 15L68 23.5V46.5C68 65.5 55.8 78.6 40 86C24.2 78.6 12 65.5 12 46.5V23.5L40 15Z"
        fill="#0D0D0D"
        stroke="#C5A05B"
        strokeWidth="1.75"
      />
      {/* Inner hairline shield frame */}
      <path
        d="M40 20.5L62.5 27.3V46.2C62.5 62.1 52.5 73 40 79.4C27.5 73 17.5 62.1 17.5 46.2V27.3L40 20.5Z"
        stroke="#80633C"
        strokeWidth="0.9"
        strokeOpacity="0.85"
      />
      {/* Original interlocking double-faceted V monogram */}
      <path
        d="M25.5 32.5L40 66.5L54.5 32.5"
        stroke="#C5A05B"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M31.5 32.5L40 53L48.5 32.5"
        stroke="#EEE9DC"
        strokeWidth="1.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Architectural horizontal crossbar detail */}
      <path
        d="M22.5 32.5H29.5M50.5 32.5H57.5"
        stroke="#C5A05B"
        strokeWidth="1.2"
        strokeLinecap="square"
      />
      <circle cx="40" cy="72.5" r="1.4" fill="#C5A05B" />
    </svg>
  );
}

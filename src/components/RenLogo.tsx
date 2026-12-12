import React from 'react';

interface RenLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Exact geometric brand mark & wordmark matching the REN Service Company PDF profiles:
 * Open geometric R, three-bar E, sharp geometric N, and flanked SERVICE COMPANY subtext.
 */
export const RenLogo: React.FC<RenLogoProps> = ({
  variant = 'light',
  size = 'md',
  className = '',
}) => {
  const strokeColor = variant === 'light' ? '#F8FAFC' : '#0B1B36';
  const subTextColor = variant === 'light' ? '#CBD5E1' : '#334155';
  const lineColor = variant === 'light' ? 'rgba(148, 163, 184, 0.55)' : 'rgba(51, 65, 85, 0.45)';

  const dimensions = {
    sm: { width: 120, height: 42 },
    md: { width: 146, height: 50 },
    lg: { width: 184, height: 64 },
  }[size];

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <svg
        width={dimensions.width}
        height={dimensions.height}
        viewBox="0 0 220 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="REN Service Company"
      >
        {/* Geometric R (open stem matching official REN brand mark) */}
        <path
          d="M12 12H45C54 12 60 17.5 60 25C60 32.5 54 38 45 38H24L53 52"
          stroke={strokeColor}
          strokeWidth="4.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />

        {/* Stylized Three-Bar E */}
        <path
          d="M84 12H132"
          stroke={strokeColor}
          strokeWidth="4.6"
          strokeLinecap="square"
        />
        <path
          d="M84 32H128"
          stroke="#3B82F6"
          strokeWidth="4.6"
          strokeLinecap="square"
        />
        <path
          d="M84 52H132"
          stroke={strokeColor}
          strokeWidth="4.6"
          strokeLinecap="square"
        />

        {/* Geometric N */}
        <path
          d="M158 52V12L206 52V12"
          stroke={strokeColor}
          strokeWidth="4.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />

        {/* Flanking Hairlines & SERVICE COMPANY Subtext */}
        <line x1="12" y1="67" x2="36" y2="67" stroke={lineColor} strokeWidth="1.4" />
        <text
          x="110"
          y="70.5"
          textAnchor="middle"
          fill={subTextColor}
          fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
          fontSize="10.2"
          fontWeight="600"
          letterSpacing="3.4"
        >
          SERVICE COMPANY
        </text>
        <line x1="184" y1="67" x2="208" y2="67" stroke={lineColor} strokeWidth="1.4" />
      </svg>
    </div>
  );
};

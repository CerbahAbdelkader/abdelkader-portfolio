import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill="#101521" />
        <rect x="1" y="1" width="62" height="62" rx="13" stroke="rgba(245,247,250,0.12)" strokeWidth="2" />
        <path
          d="M29 22.5C27.2 20.9 24.9 20 22.3 20C16.6 20 12 25.1 12 32C12 38.9 16.6 44 22.3 44C24.9 44 27.2 43.1 29 41.5"
          stroke="#F5F7FA"
          strokeWidth="4.4"
          strokeLinecap="square"
        />
        <path
          d="M35 44L43 20H44L52 44"
          stroke="#F5F7FA"
          strokeWidth="4.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path d="M38.3 36.2H48.7" stroke="#267BFF" strokeWidth="3.8" strokeLinecap="square" />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-sans text-[13px] font-semibold tracking-[0.06em] text-[#F5F7FA] uppercase">
            Cerbah
          </span>
          <span className="mt-1 text-[10px] font-medium tracking-[0.16em] text-[#9BA8BA] uppercase">
            Abdelkader
          </span>
        </span>
      )}
    </span>
  );
};

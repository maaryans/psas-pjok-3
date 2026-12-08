import React from 'react';

/**
 * PLACEHOLDER LOGO SEKOLAH — SD NEGERI PAGEBARANG 01
 * Cara mengganti dengan logo resmi sekolah:
 * 1. Simpan file logo sekolah (mis. `logo-sdn-pagebarang01.png`) ke folder `public/assets/`.
 * 2. Ganti elemen <svg> di bawah dengan:
 *    <img src="/assets/logo-sdn-pagebarang01.png" alt="Logo SD Negeri Pagebarang 01" className={className} />
 */
export const SchoolLogoPlaceholder: React.FC<{ className?: string }> = ({
  className = 'h-12 w-12',
}) => {
  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-sky-50 text-sky-700 dark:border-slate-700 dark:bg-sky-950/60 dark:text-sky-300 ${className}`}
      title="Placeholder Logo SD Negeri Pagebarang 01 (dapat diganti dengan logo resmi)"
      aria-label="Placeholder Logo SD Negeri Pagebarang 01"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-4/5 w-4/5"
        aria-hidden="true"
      >
        <path
          d="M32 6L54 14V30C54 44.5 44.4 55.2 32 59C19.6 55.2 10 44.5 10 30V14L32 6Z"
          className="fill-white stroke-current dark:fill-slate-900"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M22 25H42M22 33H42M32 18V46"
          className="stroke-amber-500 dark:stroke-amber-400"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="30" r="9" className="fill-sky-600/15 stroke-current" strokeWidth="2.2" />
        <text
          x="32"
          y="33.5"
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          className="fill-current font-display"
        >
          01
        </text>
      </svg>
    </div>
  );
};

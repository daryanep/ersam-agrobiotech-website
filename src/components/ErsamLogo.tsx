interface ErsamLogoProps {
  className?: string;
  compact?: boolean;
}

// Placeholder logo SVG
export function ErsamLogo({ className = '', compact = false }: ErsamLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="11"
          className="fill-[#143f31] dark:fill-[#a3e635]"
        />
        {/* Sprout mark */}
        <path
          d="M18 27V15.5"
          className="stroke-[#f4faf6] dark:stroke-[#071912]"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M18 19.5C13.8 19.5 10.6 16.7 10.2 12.2C14.7 12.4 17.6 15.1 18 19.5Z"
          className="fill-[#a3e635] dark:fill-[#071912]"
        />
        <path
          d="M18 16.2C18.4 11.9 21.3 9.2 25.8 9C25.4 13.5 22.3 16.2 18 16.2Z"
          className="fill-[#f4faf6] dark:fill-[#143f31]"
        />
        <circle
          cx="18"
          cy="27"
          r="2"
          className="fill-[#a3e635] dark:fill-[#071912]"
        />
      </svg>
      <span className="font-display text-[17px] font-bold tracking-tight text-ink leading-none">
        {compact ? 'ERSAM' : 'ERSAM Agro-Biotech'}
      </span>
    </span>
  );
}

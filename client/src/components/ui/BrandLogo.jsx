import { useId } from 'react';

export default function BrandLogo({ showWordmark = true, size = 34 }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `ak-grad-${uid}`;
  const borderId = `ak-border-${uid}`;

  return (
    <span className="inline-flex items-center gap-2.5 select-none group">
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="6"
            y1="6"
            x2="34"
            y2="34"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          <linearGradient
            id={borderId}
            x1="0"
            y1="0"
            x2="40"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#7c5af0" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="10"
          fill="#090d16"
          stroke={`url(#${borderId})`}
          strokeWidth="1.5"
        />
        <path
          d="M8.5 27.5L14 11L19.5 27.5M10.7 22.5H17.3"
          stroke={`url(#${gradId})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23 11V27.5M31 11L23.2 19.3L31.5 27.5"
          stroke="#f1f5f9"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 32C16 29.8 24 29.8 31.5 31.8"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>

      {showWordmark && (
        <span className="font-display font-extrabold text-lg tracking-tight flex items-baseline">
          <span className="text-text-primary group-hover:gradient-text transition-colors">
            Aniket
          </span>
          <span className="text-text-muted font-mono text-xs ml-2">
            {'{ dev }'}
          </span>
        </span>
      )}
    </span>
  );
}

export function PanchMukhiLogo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer circle - saffron */}
      <circle cx="50" cy="50" r="48" fill="url(#gradient1)" />
      
      {/* Pentagon shape (Panch = Five in Hindi) */}
      <path
        d="M50 15 L80 35 L70 70 L30 70 L20 35 Z"
        fill="white"
        stroke="#F97316"
        strokeWidth="2"
      />
      
      {/* Inner elements - representing transport paths */}
      <path
        d="M50 25 L50 45 M35 40 L50 45 M65 40 L50 45"
        stroke="#F97316"
        strokeWidth="3"
        strokeLinecap="round"
      />
      
      {/* Truck icon in center */}
      <g transform="translate(50, 52)" fill="#F97316">
        <rect x="-12" y="-8" width="18" height="10" rx="1" />
        <rect x="6" y="-5" width="6" height="7" rx="1" />
        {/* Wheels */}
        <circle cx="-6" cy="4" r="3" fill="#FBBF24" stroke="#F97316" strokeWidth="1" />
        <circle cx="8" cy="4" r="3" fill="#FBBF24" stroke="#F97316" strokeWidth="1" />
      </g>
      
      {/* Gradient definition */}
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#F97316', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#FBBF24', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
    </svg>
  );
}

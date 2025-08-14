'use client';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-32 h-8',
    md: 'w-40 h-10',
    lg: 'w-48 h-12'
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <svg
        viewBox="0 0 200 50"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3C4043" />
            <stop offset="100%" stopColor="#E3B505" />
          </linearGradient>
        </defs>
        
        {/* Sanctuary symbol - stylized building/home icon */}
        <g transform="translate(0, 5)">
          <path
            d="M15 40 L5 25 L15 10 L25 25 L15 40 Z M15 15 L15 35"
            stroke="url(#logoGradient)"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="15" cy="25" r="3" fill="#E3B505" />
        </g>
        
        {/* Sanctuary text */}
        <text
          x="35"
          y="30"
          fontFamily="Poppins, sans-serif"
          fontWeight="600"
          fontSize="16"
          fill="url(#logoGradient)"
        >
          Sanctuary
        </text>
        
        {/* Stylized 'h' */}
        <g transform="translate(140, 10)">
          <path
            d="M0 0 L0 30 M0 15 L15 15 M15 0 L15 30"
            stroke="#E3B505"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="20" cy="15" r="2" fill="#3C4043" />
        </g>
      </svg>
    </div>
  );
}
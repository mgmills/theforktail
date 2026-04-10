interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = "", size = 48 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Body */}
      <ellipse cx="42" cy="50" rx="28" ry="14" fill="currentColor" opacity="0.9" />
      {/* Forked tail - top fork */}
      <path d="M14 50 L2 34" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      {/* Forked tail - bottom fork */}
      <path d="M14 50 L2 66" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      {/* Dorsal fin */}
      <path d="M38 36 Q48 24 58 36" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* Blue eye */}
      <circle cx="66" cy="48" r="5" fill="white" />
      <circle cx="66" cy="48" r="3" fill="#38bdf8" />
      <circle cx="67.5" cy="46.5" r="1" fill="white" />
      {/* Pectoral fin */}
      <path d="M52 52 Q56 60 48 62" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function StitchDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 240 16" className="h-4 w-56 text-clay-400" fill="none">
        <path
          d="M4 10c14-9 22 9 36 0s22 9 36 0 22 9 36 0 22 9 36 0 22 9 36 0 22 9 36 0 22 9 36 0"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

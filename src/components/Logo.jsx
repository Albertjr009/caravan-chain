export default function Logo({ className = "", light = false }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        className="h-9 w-9 shrink-0"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="6" fill="#f39200" />
        <path
          d="M8 26 L16 14 L24 22 L32 12"
          stroke="#0a1d2e"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="28" r="3" fill="#0a1d2e" />
        <circle cx="28" cy="28" r="3" fill="#0a1d2e" />
      </svg>
      <div className="leading-tight">
        <span
          className={`block text-xs font-bold tracking-[0.2em] ${light ? "text-white" : "text-navy"}`}
        >
          CARAVAN
        </span>
        <span className="block text-sm font-extrabold tracking-wider text-orange">
          CHAIN
        </span>
      </div>
    </div>
  );
}

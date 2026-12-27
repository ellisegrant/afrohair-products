const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function ShieldIcon({ className = "w-6 h-6" }) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3l7 3v5.2c0 4.4-2.9 8.3-7 9.8-4.1-1.5-7-5.4-7-9.8V6l7-3z" />
      <path d="M9 12.3l2 2 4-4.2" />
    </svg>
  );
}

export function TruckIcon({ className = "w-6 h-6" }) {
  return (
    <svg {...base} className={className}>
      <path d="M3 7h10v9H3z" />
      <path d="M13 10h4l3 3v3h-7z" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17" cy="18" r="1.6" />
    </svg>
  );
}

export function ChatIcon({ className = "w-6 h-6" }) {
  return (
    <svg {...base} className={className}>
      <path d="M4 5h16v11H8l-4 4V5z" />
      <path d="M8 9h8M8 12h5" />
    </svg>
  );
}

export function LockIcon({ className = "w-6 h-6" }) {
  return (
    <svg {...base} className={className}>
      <rect x="5" y="11" width="14" height="9" rx="1.5" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function CheckIcon({ className = "w-4 h-4" }) {
  return (
    <svg {...base} strokeWidth={2.4} className={className}>
      <path d="M4 12.5l5 5L20 7" />
    </svg>
  );
}

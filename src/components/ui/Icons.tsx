import React from "react";

/* ── Bell / Notification Icon ── */
export function BellIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

/* ── Back Arrow ── */
export function BackArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

/* ── Home Icon ── */
export function HomeIcon({
  className = "",
  active = false,
}: {
  className?: string;
  active?: boolean;
}) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

/* ── Search / Browse Icon ── */
export function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="28"
      height="24"
      viewBox="0 0 28 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
      <path d="M4 6h5" />
      <path d="M4 10h3" />
    </svg>
  );
}

/* ── Profile / Person Icon ── */
export function ProfileIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

/* ── Store / Shop Icon ── */
export function StoreIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9l1-4h16l1 4" />
      <path d="M3 9h18v12H3V9z" />
      <path d="M9 21V13h6v8" />
      <path d="M7 9v2a2 2 0 0 1-4 0" />
      <path d="M11 9v2a2 2 0 0 1-4 0" />
      <path d="M15 9v2a2 2 0 0 1-4 0" />
      <path d="M19 9v2a2 2 0 0 1-4 0" />
      <path d="M21 9v2a2 2 0 0 1-2 0" />
    </svg>
  );
}

/* ── Cart / Basket Icon ── */
export function CartIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

/* ── Star / IKEA Care Button Icon ── */
export function StarIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path d="M10 0L12.47 7.53L20 10L12.47 12.47L10 20L7.53 12.47L0 10L7.53 7.53L10 0Z" />
    </svg>
  );
}

/* ── Pause Icon (for carousel) ── */
export function PauseIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

/* ── Send Icon ── */
export function SendIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="16" y1="2" x2="8" y2="10" />
      <polygon points="16 2 11 16 8 10 2 7 16 2" />
    </svg>
  );
}

/* ── Plus Icon ── */
export function PlusIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="9" y1="3" x2="9" y2="15" />
      <line x1="3" y1="9" x2="15" y2="9" />
    </svg>
  );
}

/* ── Attachment / Clip Icon ── */
export function AttachIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
    </svg>
  );
}

/* ── Microphone Icon ── */
export function MicIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );
}

/* ── Final Arrow Diagonal Icon (from assets/arrow.svg) ── */
export function ArrowDiagonalIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6 4.5C5.72386 4.5 5.5 4.27614 5.5 4C5.5 3.72386 5.72386 3.5 6 3.5H12C12.2761 3.5 12.5 3.72386 12.5 4V10C12.5 10.2761 12.2761 10.5 12 10.5C11.7239 10.5 11.5 10.2761 11.5 10V5.20711L4.35355 12.3535C4.15829 12.5488 3.84171 12.5488 3.64645 12.3535C3.45118 12.1583 3.45118 11.8417 3.64645 11.6465L10.7929 4.5H6Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ── Final Attach Icon (from assets/attach.svg) ── */
export function FinalAttachIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
    >
      <path
        d="M8.75007 4.08327L4.9584 7.87494C4.72634 8.107 4.59597 8.42175 4.59597 8.74994C4.59597 9.07813 4.72634 9.39287 4.9584 9.62494C5.19047 9.857 5.50522 9.98738 5.8334 9.98738C6.16159 9.98738 6.47634 9.857 6.7084 9.62494L10.5001 5.83327C10.9642 5.36914 11.2249 4.73965 11.2249 4.08327C11.2249 3.42689 10.9642 2.7974 10.5001 2.33327C10.0359 1.86914 9.40645 1.6084 8.75007 1.6084C8.09369 1.6084 7.4642 1.86914 7.00007 2.33327L3.2084 6.12494C2.51221 6.82113 2.12109 7.76537 2.12109 8.74994C2.12109 9.73451 2.51221 10.6787 3.2084 11.3749C3.9046 12.0711 4.84884 12.4623 5.8334 12.4623C6.81797 12.4623 7.76221 12.0711 8.4584 11.3749L12.2501 7.58327"
        stroke="currentColor"
        strokeWidth="1.16667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

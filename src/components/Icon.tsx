import type { IconName } from "@/content/services";

type Name = IconName | "phone" | "clock" | "check" | "pin" | "arrow" | "shield" | "doc" | "menu" | "close" | "star" | "valve";

const paths: Record<Name, React.ReactNode> = {
  drop: <path d="M12 3c3.5 4.2 6 7.6 6 10.6A6 6 0 0 1 6 13.6C6 10.6 8.5 7.2 12 3Z" />,
  pipe: (
    <>
      <path d="M3 8h9a4 4 0 0 1 4 4v9" />
      <path d="M3 4h9a8 8 0 0 1 8 8v9" />
      <path d="M3 4v4M16 21h4" />
    </>
  ),
  heater: (
    <>
      <rect x="6" y="2.5" width="12" height="16" rx="5" />
      <path d="M9 21.5v-3M15 21.5v-3M10 9c1-1.3 3-1.3 4 0M10 12.5c1-1.3 3-1.3 4 0" />
    </>
  ),
  bath: (
    <>
      <path d="M3 12h18v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6v-2Z" />
      <path d="M6 12V5.5A2.5 2.5 0 0 1 10.5 4M7 20l-1 2M17 20l1 2" />
    </>
  ),
  flame: <path d="M12 2.5c.5 3.5 5.5 5.5 5.5 11a5.5 5.5 0 0 1-11 0c0-2.4 1.2-4 2.5-5 .2 1.8 1 3 2.3 3.4C10.7 9 11 5.6 12 2.5Z" />,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  phone: <path d="M5 3h3.5l1.8 4.6-2.3 1.4a11 11 0 0 0 7 7l1.4-2.3L21 15.5V19a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  doc: (
    <>
      <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M14 3v5h5M9 13h7M9 17h5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />,
  valve: (
    <>
      <path d="M2 14h6M16 14h6M8 10h8v8H8z" />
      <path d="M12 10V5M8 5h8" />
    </>
  ),
};

export function Icon({ name, className = "size-5" }: { name: Name; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

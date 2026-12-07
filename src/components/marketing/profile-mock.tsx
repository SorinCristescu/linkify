import { Mail } from "lucide-react";
import type { ReactNode } from "react";

// ponytail: static Sunset sample for marketing; M1-29 swaps it for the real renderer + theme.
const LINKS = ["Portfolio", "Latest work", "Shop prints", "Get in touch"];

// Brand icons are gone from Lucide; outline stand-ins from docs/design/assets/icons until M1-22.
const Stroke = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    className="size-[18px] fill-none stroke-current stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round]"
  >
    {children}
  </svg>
);
const SOCIAL = [
  <Stroke key="insta">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </Stroke>,
  <Stroke key="tiktok">
    <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.6 2.6 2.5 4.2 5 4.5" />
  </Stroke>,
  <Stroke key="yt">
    <rect x="2" y="5" width="20" height="14" rx="4.5" />
    <path d="M10 9.5v5l4.5-2.5z" />
  </Stroke>,
  <Mail key="mail" className="size-[18px]" strokeWidth={1.6} aria-hidden />,
];

/** Sample public Profile ("Lune Studio", Sunset theme) shown inside marketing phone frames. */
export function ProfileMock() {
  return (
    <div className="font-heading flex h-full flex-col items-center gap-2.5 bg-[linear-gradient(180deg,#fdba74_0%,#fb7185_58%,#a855f7_100%)] px-5 pt-14 pb-5">
      <div className="flex size-[76px] items-center justify-center rounded-full border-3 border-white bg-[#fff7ed] text-[26px] font-semibold text-[#9a3412]">
        LS
      </div>
      <div className="text-xl font-bold tracking-[-0.02em] text-[#1c1917]">
        Lune Studio
      </div>
      <div className="text-[13px] text-[#44403c]">Design-first ceramics</div>
      <div className="mt-1 mb-1.5 flex gap-2.5 text-[#1c1917]">{SOCIAL}</div>
      <div className="flex w-full flex-col gap-2.5">
        {LINKS.map((label) => (
          <span
            key={label}
            className="block rounded-full bg-white px-4 py-3 text-center text-[13px] font-medium text-[#1c1917]"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

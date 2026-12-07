import { Check, Mail, Sparkle } from "lucide-react";
import { ClaimField } from "@/components/marketing/claim-field";
import { ProfileMock } from "@/components/marketing/profile-mock";
import { Badge } from "@/components/ui/badge";
import { IconTile } from "@/components/ui/icon-tile";
import { PhoneFrame } from "@/components/ui/phone-frame";

const PROOF = ["Custom domains", "Instagram auto-sync", "Forms & lead capture"];

export function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-14 px-4 pt-20 pb-24 md:px-10">
      <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-7">
        <Badge variant="accent" className="self-start">
          <Sparkle strokeWidth={1.6} />
          Link in bio, grown into a mini site
        </Badge>
        <h1 className="text-[52px] leading-[0.98] font-semibold tracking-[-0.04em] sm:text-[84px]">
          One link for everything you make.
        </h1>
        <p className="text-ink-soft max-w-[540px] text-[17px] leading-[1.6]">
          Links, folders, tabs, forms, embeds and files on one page at
          linkify.co/you. Edit it live, see who visits, and collect emails
          without another tool.
        </p>
        <ClaimField />
        <ul className="text-ink-soft flex flex-wrap gap-5 text-[13px]">
          {PROOF.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="bg-success-soft text-success-text flex size-5 items-center justify-center rounded-full">
                <Check className="size-3" strokeWidth={2.4} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div
        aria-hidden
        className="bg-shell relative flex flex-[1_1_420px] justify-center rounded-3xl px-6 py-12"
      >
        <PhoneFrame>
          <ProfileMock />
        </PhoneFrame>
        <div className="bg-background absolute bottom-[72px] left-0 flex w-[232px] items-center gap-3 rounded-xl p-3 shadow-[0_10px_28px_-8px_rgb(20_20_20/.18),0_0_0_1px_rgb(20_20_20/.05)] sm:-left-3">
          <IconTile variant="accent">
            <Mail strokeWidth={1.6} />
          </IconTile>
          <span className="flex flex-col gap-0.5 text-xs">
            <span className="text-muted-foreground text-[11px] tracking-[0.06em] uppercase">
              New lead · now
            </span>
            Priya joined your list
          </span>
        </div>
        <div className="absolute top-[72px] right-0 flex w-[196px] flex-col gap-1.5 rounded-xl bg-[#141414] p-3.5 text-white shadow-[0_10px_28px_-8px_rgb(20_20_20/.35)] sm:-right-3">
          <span className="text-[11px] tracking-[0.06em] text-[#c5c2bd] uppercase">
            This week
          </span>
          <span className="font-heading text-[22px] font-semibold tracking-[-0.02em]">
            1,284 views
          </span>
          <span className="text-xs text-[#c5c2bd]">312 link clicks</span>
        </div>
      </div>
    </section>
  );
}

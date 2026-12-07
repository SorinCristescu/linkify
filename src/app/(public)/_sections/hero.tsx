import { Check, Sparkle } from "lucide-react";
import { ClaimField } from "@/components/marketing/claim-field";
import { Badge } from "@/components/ui/badge";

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
      {/* Hero visual (phone + floating cards) lands in L-03. */}
    </section>
  );
}

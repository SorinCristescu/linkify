import { cn } from "cn";

/** Text wordmark "linkify." — Inter 700, ink with an orange dot (docs/design › Brand). */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-heading text-foreground text-[22px] leading-none font-bold tracking-[-0.03em]",
        className,
      )}
    >
      linkify<span className="text-primary-strong">.</span>
    </span>
  );
}

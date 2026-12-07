import { cn } from "cn";
import type { ReactNode } from "react";

const SIZES = {
  default: "h-[612px] w-[300px] rounded-[48px] p-2.5 [--screen:38px]",
  compact: "h-[432px] w-[216px] rounded-[38px] p-2 [--screen:30px]",
};

/** Dark device frame used by every preview (docs/design/components.md › Phone frame). */
export function PhoneFrame({
  children,
  size = "default",
  className,
}: {
  children: ReactNode;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex-none bg-[#161616] shadow-[0_30px_60px_-24px_rgb(20_20_20/.45)]",
        SIZES[size],
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute top-[18px] left-1/2 z-10 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-[#161616]"
      />
      <div className="relative h-full overflow-hidden rounded-(--screen)">
        {children}
      </div>
    </div>
  );
}

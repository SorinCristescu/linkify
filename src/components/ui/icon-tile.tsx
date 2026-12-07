import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

/** Square icon holder (docs/design/components.md › Icon tile). */
const iconTileVariants = cva(
  "inline-flex shrink-0 items-center justify-center [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        neutral: "bg-secondary text-foreground",
        accent: "bg-primary-soft text-orange-800",
      },
      size: {
        sm: "size-8 rounded-md [&_svg]:size-4",
        default: "size-9 rounded-lg [&_svg]:size-[18px]",
        lg: "size-11 rounded-lg [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "neutral", size: "default" },
  },
);

export function IconTile({
  className,
  variant,
  size,
  ...props
}: ComponentProps<"span"> & VariantProps<typeof iconTileVariants>) {
  return (
    <span
      className={cn(iconTileVariants({ variant, size }), className)}
      {...props}
    />
  );
}

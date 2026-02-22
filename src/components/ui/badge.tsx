import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "light" | "dark";
};

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, tone = "light", ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em]",
        tone === "light" && "bg-foreground text-background",
        tone === "dark" && "border border-foreground/40 text-foreground",
        className
      )}
      {...props}
    />
  )
);
Badge.displayName = "Badge";

export { Badge };

import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost";
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] transition",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          variant === "primary" && "bg-foreground text-background hover:bg-foreground/80",
          variant === "outline" &&
            "border border-foreground/40 text-foreground hover:border-foreground hover:bg-foreground/10",
          variant === "ghost" && "text-foreground/70 hover:text-foreground",
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };

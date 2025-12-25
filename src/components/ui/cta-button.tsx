import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface CTAButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "default" | "lg" | "xl";
  pulse?: boolean;
}

const CTAButton = forwardRef<HTMLButtonElement, CTAButtonProps>(
  ({ className, variant = "primary", size = "default", pulse = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-body font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-cta/30",
          {
            "bg-gradient-cta text-cta-foreground hover:brightness-105 shadow-cta": variant === "primary",
            "bg-primary text-primary-foreground hover:bg-primary-light": variant === "secondary",
            "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground": variant === "outline",
          },
          {
            "px-6 py-3 text-base": size === "default",
            "px-8 py-4 text-lg": size === "lg",
            "px-10 py-5 text-xl": size === "xl",
          },
          pulse && "animate-pulse-soft",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

CTAButton.displayName = "CTAButton";

export { CTAButton };

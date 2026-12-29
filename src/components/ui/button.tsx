import { type ButtonHTMLAttributes, forwardRef } from "react";

import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "border border-transparent bg-espresso text-ivory hover:bg-espresso/85",
  secondary: "border border-transparent bg-ivory text-ink hover:bg-surface",
  outline: "border border-espresso/35 text-ink hover:border-espresso hover:bg-surface",
  ghost: "text-ink hover:bg-ink/5",
};

export function buttonVariants(variant: ButtonVariant = "primary", className?: string) {
  return cn(
    "inline-flex min-h-12 items-center justify-center gap-3 rounded-xs px-5 py-2.5 text-center text-sm font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 sm:px-6",
    variantClasses[variant],
    className,
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return <button ref={ref} className={buttonVariants(variant, className)} {...props} />;
  },
);

Button.displayName = "Button";

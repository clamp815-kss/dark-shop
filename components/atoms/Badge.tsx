import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "muted";
}

export function Badge({ children, variant = "default" }: BadgeProps) {
  const variants = {
    default: "bg-[var(--color-primary)] text-[var(--color-primary-foreground)]",
    accent: "bg-[var(--color-accent)] text-[var(--color-accent-foreground)]",
    muted: "bg-[var(--color-muted)] text-[var(--color-muted-foreground)]",
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
}

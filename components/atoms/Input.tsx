import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = "", ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2 text-[var(--color-foreground)]">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-2 rounded-lg bg-[var(--color-input)] border border-[var(--color-border)] text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)] transition-all ${className}`}
        {...props}
      />
      {error && (
        <p className="text-[var(--color-destructive)] text-sm mt-1">{error}</p>
      )}
    </div>
  );
}

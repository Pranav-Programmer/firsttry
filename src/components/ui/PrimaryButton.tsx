import type { ComponentProps } from "react";

export function PrimaryButton({ children, ...props }: Omit<ComponentProps<"button">, "className" | "style">) {
  return (
    <button type="button" {...props}
      className="min-h-14 min-w-12 w-full justify-center gap-2 rounded-xl bg-action px-4 py-2 font-semibold text-on-action focus-visible:outline-ink">
      {children}
    </button>
  );
}

import type { ComponentProps } from "react";

const VARIANT_CLASSES = {
  primary: "bg-primary border-primary",
  outline: "border-line hover:border-primary",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof VARIANT_CLASSES;
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`min-h-9 rounded-control border px-4 py-2 text-sm font-bold cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    />
  );
}

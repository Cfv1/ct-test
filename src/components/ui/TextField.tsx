import type { ComponentProps } from "react";

type TextFieldProps = ComponentProps<"input"> & {
  label: string;
  prefix?: string;
};

export function TextField({ label, prefix, ...props }: TextFieldProps) {
  return (
    <label className="block">
      <span className="block font-label text-sm font-bold uppercase">{label}</span>
      <span className="mt-3 flex h-16 items-center rounded-control border border-foreground/8 bg-field px-4 text-xl font-bold focus-within:border-primary">
        {prefix}
        <input className="h-full w-full bg-transparent outline-none" {...props} />
      </span>
    </label>
  );
}

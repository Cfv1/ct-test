import type { ComponentProps } from "react";

type TextFieldProps = ComponentProps<"input"> & {
  label: string;
  prefix?: string;
};

export function TextField({ label, prefix, ...props }: TextFieldProps) {
  return (
    <label className="block">
      <span className="text-xs font-bold uppercase">{label}</span>
      <span className="mt-2 flex items-center rounded-control border border-line bg-field px-3 focus-within:border-primary">
        {prefix && <span className="font-semibold">{prefix}</span>}
        <input className="w-full bg-transparent py-3 font-semibold outline-none" {...props} />
      </span>
    </label>
  );
}

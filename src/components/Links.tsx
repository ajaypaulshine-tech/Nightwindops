import { ChevronRight } from "lucide-react";

/** The pill button and quiet text link used together under headlines. */
export default function Links({ primary, secondary, dark }: {
  primary?: [string, string];
  secondary?: [string, string];
  dark?: boolean;
}) {
  return (
    <div data-rise className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
      {primary && <a href={primary[1]} className="pill">{primary[0]}</a>}
      {secondary && (
        <a href={secondary[1]} className={`group inline-flex min-h-11 items-center hover:underline ${dark ? "text-teal-light" : "text-teal"}`}>
          {secondary[0]} <ChevronRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      )}
    </div>
  );
}

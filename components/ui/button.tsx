import { cn } from "@/lib/utils";

export function buttonStyles(
  variant: "primary" | "secondary" | "icon" = "primary",
) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
    variant === "primary" &&
      "bg-white px-5 py-3 text-zinc-950 hover:bg-zinc-200",
    variant === "secondary" &&
      "border border-white/12 bg-white/[0.03] px-5 py-3 text-zinc-100 hover:border-white/25 hover:bg-white/[0.07]",
    variant === "icon" &&
      "size-11 border border-white/12 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-zinc-100",
  );
}

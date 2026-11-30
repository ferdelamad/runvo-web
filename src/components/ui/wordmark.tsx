import { cn } from "@/lib/cn";

const sizes = {
  sm: "text-[22px]",
  /** The header's, about 18% bigger than the footer's. */
  md: "text-[31px]",
} as const;

/** The Runvo logo: "runvo" in lowercase, heavy, tightly set Geist. */
export function Wordmark({ size = "md", className }: { size?: keyof typeof sizes; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block leading-none font-bold tracking-[-0.055em] whitespace-nowrap",
        sizes[size],
        className,
      )}
    >
      runvo
    </span>
  );
}

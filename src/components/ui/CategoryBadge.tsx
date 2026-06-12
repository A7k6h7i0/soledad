import { cn } from "@/lib/utils";

interface CategoryBadgeProps {
  category: string;
  className?: string;
}

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        "inline-block bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white",
        className,
      )}
    >
      {category}
    </span>
  );
}

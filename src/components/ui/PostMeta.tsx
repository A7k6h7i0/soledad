import { CalendarDays } from "lucide-react";

interface PostMetaProps {
  date: string;
  light?: boolean;
}

export function PostMeta({ date, light }: PostMetaProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs ${light ? "text-white/80" : "text-muted"}`}
    >
      <CalendarDays className="h-3.5 w-3.5" />
      {date}
    </span>
  );
}

import { stylePosts } from "@/lib/data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ListCard, OverlayCard } from "@/components/ui/PostCard";

export function StyleSection() {
  const [featured, ...rest] = stylePosts;

  return (
    <section id="style" className="border-t border-border pt-12">
      <SectionTitle title="Latest in Style" />
      <ListCard post={featured} />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {rest.map((post, i) => (
          <OverlayCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </section>
  );
}

import { lifestylePosts } from "@/lib/data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ListCard, OverlayCard } from "@/components/ui/PostCard";

export function LifestyleSection() {
  const [featured, ...rest] = lifestylePosts;

  return (
    <section id="lifestyle">
      <SectionTitle title="Latest in Life Style" />
      <ListCard post={featured} />
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {rest.slice(0, 2).map((post, i) => (
          <ListCard key={post.id} post={post} index={i + 1} />
        ))}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {rest.slice(2).map((post, i) => (
          <OverlayCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </section>
  );
}

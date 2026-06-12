import { fashionPosts } from "@/lib/data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GridCard } from "@/components/ui/PostCard";

export function FashionSection() {
  return (
    <section id="fashion" className="border-t border-border pt-12">
      <SectionTitle title="Latest In Fashion" />
      <div className="grid gap-6 sm:grid-cols-2">
        {fashionPosts.map((post, i) => (
          <GridCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </section>
  );
}

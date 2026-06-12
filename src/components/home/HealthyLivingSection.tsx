import { healthPosts } from "@/lib/data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ListCard } from "@/components/ui/PostCard";

export function HealthyLivingSection() {
  return (
    <section id="health" className="border-t border-border pt-12">
      <SectionTitle title="Healthy Living" />
      <div className="space-y-0">
        {healthPosts.map((post, i) => (
          <ListCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </section>
  );
}

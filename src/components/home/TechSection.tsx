import { techPosts } from "@/lib/data";

export function TechSection() {
  return (
    <section id="technology" className="border-t border-border bg-dark py-10 text-white lg:py-14">
      <div className="container-soledad">
        <div className="mb-8">
          <h2 className="font-[family-name:var(--font-oswald)] text-xl font-semibold uppercase tracking-wide sm:text-2xl">
            Featured Tech In This Week
          </h2>
          <span className="mt-3 inline-block h-0.5 w-12 bg-accent" />
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          {techPosts.map((post, i) => (
            <article
              key={post.id}
              className="group flex gap-4 border-b border-white/10 pb-4 last:border-b-0"
            >
              <span className="font-[family-name:var(--font-oswald)] text-3xl font-bold leading-none text-white/20">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-[family-name:var(--font-oswald)] text-base font-medium uppercase leading-snug text-white transition group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="mt-2 text-xs text-white/50">{post.date}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";
import { sidebarPopular, socialLinks, subscribeBannerImage } from "@/lib/data";
import { PostMeta } from "@/components/ui/PostMeta";
import { socialIconMap } from "@/components/ui/SocialIcons";

export function Sidebar() {
  return (
    <aside className="space-y-10">
      <div className="border border-border bg-white p-6">
        <h3 className="mb-5 font-[family-name:var(--font-oswald)] text-lg font-semibold uppercase tracking-wide">
          About Soledad
        </h3>
        <p className="text-sm leading-relaxed text-muted">
          Soledad is a multi-concept blog and magazine theme designed for
          publishers who want a polished, high-traffic layout with flexible
          sections and beautiful typography.
        </p>
        <div className="mt-5 flex gap-3">
          {socialLinks.slice(0, 4).map((link) => {
            const Icon = socialIconMap[link.label as keyof typeof socialIconMap] ?? socialIconMap.Facebook;
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="flex h-9 w-9 items-center justify-center bg-surface text-foreground transition hover:bg-accent hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </Link>
            );
          })}
        </div>
      </div>

      <div className="border border-border bg-white p-6">
        <h3 className="mb-5 font-[family-name:var(--font-oswald)] text-lg font-semibold uppercase tracking-wide">
          Popular Posts
        </h3>
        <ul className="space-y-5">
          {sidebarPopular.map((post) => (
            <li key={post.id} className="group flex gap-4">
              <Link href="#" className="relative h-20 w-20 shrink-0 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                  sizes="80px"
                />
              </Link>
              <div>
                <Link
                  href="#"
                  className="line-clamp-2 font-[family-name:var(--font-oswald)] text-sm font-medium uppercase leading-snug text-dark transition group-hover:text-accent"
                >
                  {post.title}
                </Link>
                <div className="mt-2">
                  <PostMeta date={post.date} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative overflow-hidden border border-border">
        <Image
          src={subscribeBannerImage}
          alt="Subscribe banner"
          width={600}
          height={800}
          className="h-72 w-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 p-6 text-center text-white">
          <p className="font-[family-name:var(--font-oswald)] text-xl font-semibold uppercase tracking-wide">
            Subscribe
          </p>
          <p className="mt-2 text-sm text-white/80">
            Get the latest stories delivered to your inbox.
          </p>
          <form className="mt-5 flex w-full max-w-xs flex-col gap-2 sm:flex-row">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 border-0 px-3 py-2 text-sm text-dark outline-none"
            />
            <button
              type="button"
              className="bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-accent-hover"
            >
              Join
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}

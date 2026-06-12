import Link from "next/link";
import { navLinks, socialLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer id="contact" className="mt-16 bg-dark text-white">
      <div className="container-soledad grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="font-[family-name:var(--font-oswald)] text-3xl font-bold uppercase tracking-[0.08em]">
            Soledad
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Multi-concept blog and magazine theme replica. Built with Next.js,
            Tailwind CSS, and Framer Motion for a fast, responsive publishing
            experience.
          </p>
        </div>

        <div>
          <h4 className="font-[family-name:var(--font-oswald)] text-sm font-semibold uppercase tracking-wider">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-white/65 transition hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-[family-name:var(--font-oswald)] text-sm font-semibold uppercase tracking-wider">
            Categories
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-white/65">
            <li>
              <Link href="#fashion" className="transition hover:text-accent">
                Fashion
              </Link>
            </li>
            <li>
              <Link href="#technology" className="transition hover:text-accent">
                Technology
              </Link>
            </li>
            <li>
              <Link href="#lifestyle" className="transition hover:text-accent">
                Travel & Lifestyle
              </Link>
            </li>
            <li>
              <Link href="#health" className="transition hover:text-accent">
                Healthy Living
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-[family-name:var(--font-oswald)] text-sm font-semibold uppercase tracking-wider">
            Follow Us
          </h4>
          <ul className="mt-4 space-y-2">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-white/65 transition hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-soledad flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Soledad Theme Demo. All rights reserved.</p>
          <p>Replica built for ThemeForest showcase purposes.</p>
        </div>
      </div>
    </footer>
  );
}

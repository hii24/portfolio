import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative border-t border-border/40 px-6 py-12 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-foreground-subtle md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="hidden md:inline">·</span>
          <span>Built with Next.js + GSAP + R3F</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={profile.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Telegram
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-foreground"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 text-sm text-dim sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon-128.webp" alt="" className="size-8 rounded-[9px] ring-1 ring-white/10" />
          <div>
            <p className="font-display font-semibold text-mist">{site.name}</p>
            <p>{site.tagline}</p>
          </div>
        </div>
        <div className="flex flex-col gap-1 sm:items-end">
          <a href={`mailto:${site.contactEmail}`} className="transition-colors hover:text-mist">
            {site.contactEmail}
          </a>
          <p>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}

import { LucideIcon } from 'lucide-react';

interface PageHeroProps {
  badge?: string;
  badgeIcon?: LucideIcon;
  title: string;
  subtitle: string;
  imageUrl?: string;
}

/**
 * Shared page banner (About, Services, Events, Gallery, Blog, Contact):
 * a bold brand-orange panel with a dark accent block and a large display title.
 * Same look as the footer accent colour, so every page opens consistently.
 * An optional admin-set imageUrl shows through behind the orange tint —
 * omit it and the panel stays the original flat brand colour.
 */
export default function PageHero({ badge, badgeIcon: Icon, title, subtitle, imageUrl }: PageHeroProps) {
  // Highlight the last word of the title in ink, against the orange panel.
  const words = title.trim().split(' ');
  const last = words.pop();

  return (
    <section className="px-3 pt-6 sm:px-4 md:pt-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-xl bg-fitness-primary px-6 py-14 text-ink md:px-16 md:py-24">
        {imageUrl && (
          <>
            <img src={imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" aria-hidden />
            <div className="absolute inset-0 bg-fitness-primary/80" aria-hidden />
          </>
        )}
        {/* Bold diagonal accent block, not a soft blurred glow */}
        <div className="pointer-events-none absolute -right-16 -top-16 hidden h-64 w-64 rotate-45 bg-ink/90 sm:block" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[linear-gradient(rgba(0,0,0,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.6)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]"
          aria-hidden
        />
        {Icon && (
          <Icon size={280} strokeWidth={0.8} className="pointer-events-none absolute -bottom-12 -right-6 hidden rotate-12 text-ink/10 md:block" aria-hidden />
        )}

        <div className="enter-up relative max-w-3xl">
          {badge && (
            <p className="badge mb-5 !text-ink before:!bg-ink">
              {badge}
            </p>
          )}
          <h1 className="font-display text-4xl font-extrabold uppercase italic leading-[1.0] tracking-tight sm:text-5xl md:text-7xl">
            {words.length > 0 && `${words.join(' ')} `}
            <span className="text-ink/80">{last}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/70 md:text-lg">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}

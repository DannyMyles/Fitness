import { Award, Dumbbell, Star, Users, type LucideIcon } from 'lucide-react';

interface Stat {
  icon: LucideIcon;
  value: string;
  label: string;
}

const stats: Stat[] = [
  { icon: Award, value: '10', label: 'Years Experience' },
  { icon: Users, value: '100+', label: 'Clients Trained' },
  { icon: Dumbbell, value: '6+', label: 'Training Programs' },
  { icon: Star, value: '4.9/5', label: 'Average Rating' },
];

/**
 * Dark counter band, same visual treatment as PageHero/Footer (ink panel +
 * brand-color blur glow + faint grid) so it reads as part of the same
 * template rather than a one-off section.
 */
export default function StatsBand() {
  return (
    <section className="px-3 sm:px-4">
      <div className="reveal relative mx-auto max-w-7xl overflow-hidden rounded-xl bg-ink px-6 py-12 text-white md:px-16 md:py-16">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rotate-45 bg-fitness-primary/90" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]"
          aria-hidden
        />

        <div className="relative grid grid-cols-2 gap-5 md:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <div
              key={label}
              className={`reveal relative border border-white/15 p-5 text-center reveal-delay-${Math.min(i + 1, 3)}`}
            >
              <span className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-fitness-primary" aria-hidden />
              <span className="absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-fitness-primary" aria-hidden />
              <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-fitness-primary" aria-hidden />
              <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-fitness-primary" aria-hidden />
              <Icon size={22} className="mx-auto mb-3 text-fitness-primary-light" />
              <p className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{value}</p>
              <p className="mt-1 text-sm uppercase tracking-wide text-white/60">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

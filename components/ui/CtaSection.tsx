import Link from 'next/link';
import { ArrowRight, LucideIcon } from 'lucide-react';

interface CtaButton {
  label: string;
  href: string;
}

interface CtaSectionProps {
  badge?: string;
  badgeIcon?: LucideIcon;
  title: string;
  subtitle: string;
  primary: CtaButton;
  secondary?: CtaButton;
}

// Shared closing CTA — used at the end of Home/About/Services/Events instead
// of each page rolling its own near-identical "Ready to Transform?" block.
export default function CtaSection({ badge, badgeIcon: Icon, title, subtitle, primary, secondary }: CtaSectionProps) {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="relative rounded-lg overflow-hidden bg-fitness-primary px-6 py-16 md:px-16 md:py-20 text-center">
          {/* Texture layer only — no blurred glow orbs, flat solid block */}
          <div className="absolute inset-0 opacity-[0.15] bg-pattern-dots" />

          <div className="relative z-10 max-w-2xl mx-auto">
            {badge && (
              <div className="inline-flex items-center gap-2 bg-fitness-dark px-4 py-2 text-xs font-bold uppercase tracking-wider text-white mb-6 border-l-[3px] border-white">
                {Icon && <Icon size={14} />}
                {badge}
              </div>
            )}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold uppercase italic text-white leading-[1.0] mb-4">
              {title}
            </h2>
            <div className="w-14 h-1 bg-white/40 mx-auto mb-5" />
            <p className="text-lg text-white/85 leading-relaxed mb-8">{subtitle}</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={primary.href}
                className="inline-flex items-center justify-center gap-2 bg-fitness-dark text-white px-8 py-4 font-bold uppercase tracking-wide text-sm hover:bg-black transition-colors duration-300"
              >
                {primary.label}
                <ArrowRight size={18} />
              </Link>
              {secondary && (
                <Link
                  href={secondary.href}
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/70 text-white px-8 py-4 font-bold uppercase tracking-wide text-sm hover:bg-white/10 hover:border-white transition-colors duration-300"
                >
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { trainingService, Training } from '@/app/api_services/trainingService';
import { whatsappLink } from '@/app/lib/backend';
import { appSettingsService, HeroSettings } from '@/app/api_services/appSettingsService';

type Slide = { title: string; price: string; image: string };

const DEFAULT_FALLBACK_SLIDES: Slide[] = [
  { title: 'Personal Training', price: 'From KES 5,000/month', image: '/images/021.JPG' },
  { title: 'Online Coaching', price: 'From KES 3,000/month', image: '/images/026.JPG' },
];

function toSlides(trainings: Training[]): Slide[] {
  return trainings.slice(0, 4).map((t) => ({
    title: t.title,
    price: t.price,
    image: t.image || DEFAULT_FALLBACK_SLIDES[0].image,
  }));
}

const Hero = () => {
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [slideIndex, setSlideIndex] = useState(0);
  const [heroSettings, setHeroSettings] = useState<HeroSettings>({});

  useEffect(() => {
    trainingService
      .getAllTrainings()
      .then((res) => setTrainings(trainingService.sortForDisplay(res.trainings)))
      .catch(() => setTrainings([]));
    appSettingsService
      .getPublic()
      .then((info) => setHeroSettings(info.settings?.hero || {}))
      .catch(() => {});
  }, []);

  // Admin-uploaded hero photos (one or many) take priority over the
  // services slideshow and the hardcoded fallback photos.
  const customImages = heroSettings.images?.length ? heroSettings.images : heroSettings.imageUrl ? [heroSettings.imageUrl] : [];
  const customSlides: Slide[] = customImages.map((image) => ({ title: '', price: '', image }));

  const slides = customSlides.length > 0 ? customSlides : trainings.length >= 2 ? toSlides(trainings) : DEFAULT_FALLBACK_SLIDES;
  const totalSlides = slides.length;

  useEffect(() => {
    if (totalSlides <= 1) return;
    const id = setInterval(() => setSlideIndex((i) => (i + 1) % totalSlides), 6000);
    return () => clearInterval(id);
  }, [totalSlides]);

  const slide = slides[slideIndex % totalSlides];
  const defaultWhatsappHref = whatsappLink("Hi Marksila254! I'd like to start training.");
  const primaryHref = heroSettings.primaryCtaUrl || defaultWhatsappHref;
  const isPrimaryExternal = primaryHref === defaultWhatsappHref || /^https?:\/\//.test(primaryHref);

  return (
    <section className="relative flex min-h-[720px] w-full items-center overflow-hidden md:h-screen md:min-h-[760px]">
      {slides.map((s, i) => (
        <img
          key={i}
          src={s.image}
          alt={s.title}
          className={`absolute inset-0 h-full w-full origin-center object-cover object-[center_20%] transition-opacity duration-700 ${
            i === slideIndex % totalSlides ? 'hero-zoom opacity-100' : 'scale-[1.15] opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

      <div className="relative z-10 w-full pt-32 pb-14 md:pt-0 md:pb-0">
        <div className="container-fitness">
          <div className="max-w-3xl">
            <div className="enter-up badge !text-fitness-primary-light">
              {heroSettings.eyebrow || 'Personal Training in Nairobi'}
            </div>
            <h1 className="enter-up mt-6 font-display text-6xl font-extrabold uppercase italic leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-8xl">
              {heroSettings.title || 'Train How'}<br />
              <span className="text-fitness-primary">{heroSettings.highlight || 'You Want'}</span>
            </h1>
            <p className="enter-up mt-6 max-w-xl text-lg text-gray-300 sm:text-xl" style={{ animationDelay: '0.1s' }}>
              {heroSettings.subtitle || 'Strength, fat-loss and performance coaching built around your body, your schedule and your goals — in-person or online.'}
            </p>

            <div className="enter-up mt-10 flex flex-wrap gap-4" style={{ animationDelay: '0.2s' }}>
              {isPrimaryExternal ? (
                <a href={primaryHref} target="_blank" rel="noopener noreferrer" className="btn-primary !px-8 !py-4 !text-base inline-flex items-center gap-2">
                  {heroSettings.primaryCtaLabel || 'Join Today'} <ArrowRight size={18} />
                </a>
              ) : (
                <Link href={primaryHref} className="btn-primary !px-8 !py-4 !text-base inline-flex items-center gap-2">
                  {heroSettings.primaryCtaLabel || 'Join Today'} <ArrowRight size={18} />
                </Link>
              )}
              <Link href={heroSettings.secondaryCtaUrl || '/services'} className="btn-outline-light !px-8 !py-4 !text-base">
                {heroSettings.secondaryCtaLabel || 'View Programs'}
              </Link>
            </div>

            {(slide.title || slide.price) && (
              <div className="enter-up mt-8 flex items-center gap-6 border-t border-white/15 pt-6" style={{ animationDelay: '0.3s' }}>
                <div>
                  <p className="font-display text-3xl font-extrabold text-white">{slide.price}</p>
                  <p className="text-base text-gray-400">{slide.title}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Slide dots */}
      {totalSlides > 1 && (
        <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center gap-2 md:justify-start md:left-[max(1.5rem,calc((100vw-1280px)/2+1.5rem))]">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlideIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 transition-all ${
                i === slideIndex ? 'w-8 bg-fitness-primary' : 'w-4 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Hero;

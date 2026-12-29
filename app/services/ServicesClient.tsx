'use client';

import { useState, useEffect } from 'react';
import { whatsappLink } from '@/app/lib/backend';
import { Dumbbell, Heart, Zap, Clock, Users, Award, CheckCircle, Star, ArrowRight, Loader2, RefreshCw, AlertCircle, type LucideIcon, MessageCircle, Quote } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import CtaSection from '@/components/ui/CtaSection';
import EmptyState from '@/components/ui/EmptyState';
import { Training, trainingService } from '@/app/api_services/trainingService';
import { usePageBanner } from '@/app/lib/usePageBanner';
import { optimizedSrc } from '@/app/lib/imageSrc';

const iconMap: Record<string, LucideIcon> = { Dumbbell, Heart, Zap, Clock, Users, Award, Star, CheckCircle };

const processSteps = [
  { step: '01', title: 'Consultation', description: 'Free initial consultation to discuss your goals and assess your needs.' },
  { step: '02', title: 'Custom Plan', description: 'Receive a personalized training and nutrition plan tailored to you.' },
  { step: '03', title: 'Training', description: 'Begin your training program with ongoing support and adjustments.' },
  { step: '04', title: 'Results', description: 'Achieve your goals and maintain your new healthy lifestyle.' }
];

// Corporate-only offerings live on /corporate.
const forThisPage = (list: Training[]) => trainingService.sortForDisplay(list).filter((t) => t.audience !== 'corporate');

export default function ServicesClient({ initialTrainings }: { initialTrainings: Training[] | null }) {
  const banner = usePageBanner('services');
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [trainings, setTrainings] = useState<Training[]>(() => (initialTrainings ? forThisPage(initialTrainings) : []));
  const [isLoadingTrainings, setIsLoadingTrainings] = useState(!initialTrainings);
  const [trainingsError, setTrainingsError] = useState('');

  const fetchTrainings = () => {
    setIsLoadingTrainings(true);
    setTrainingsError('');
    trainingService
      .getAllTrainings()
      .then((response) => setTrainings(forThisPage(response.trainings)))
      .catch(() => setTrainingsError('Could not load services. Please check back shortly.'))
      .finally(() => setIsLoadingTrainings(false));
  };

  useEffect(() => {
    if (!initialTrainings) fetchTrainings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="pt-0">
      {/* Hero Section */}
      <PageHero
        badge={banner.eyebrow || 'Professional Services'}
        badgeIcon={Zap}
        title={banner.title || 'My Services'}
        subtitle={banner.subtitle || 'Professional fitness services tailored to help you achieve your health and wellness goals.'}
        imageUrl={banner.imageUrl}
      />
        
      {/* Services Grid */}
      <section className="py-20 section-tint">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="badge justify-center mb-4">
              Training Programs
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold uppercase italic leading-[1.0] text-white mb-4">
              Choose Your <span className="text-fitness-primary">Fitness Path</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Select from a variety of training options designed to fit your lifestyle and goals.
            </p>
          </div>

          {isLoadingTrainings ? (
            <div className="flex flex-col items-center justify-center py-16 text-gray-500">
              <Loader2 size={32} className="animate-spin mb-4 text-fitness-primary" />
              <p>Loading services...</p>
            </div>
          ) : trainingsError ? (
            <EmptyState
              icon={AlertCircle}
              title="Couldn't load services"
              description={trainingsError}
              action={{ label: 'Try Again', icon: RefreshCw, onClick: fetchTrainings }}
            />
          ) : trainings.length === 0 ? (
            <EmptyState
              icon={Dumbbell}
              title="No services available right now"
              description="Please check back soon, or get in touch to ask about training options directly."
              action={{ label: 'Contact Me', href: '/contact' }}
            />
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainings.map((training, index) => {
              const Icon = (training.icon && iconMap[training.icon]) || Dumbbell;
              return (
              <div
                key={training.id}
                className={`card-fitness group flex flex-col overflow-hidden ${hoveredCard === index ? 'ring-2 ring-fitness-primary' : ''}`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={optimizedSrc(training.image, 828)}
                    alt={training.title}
                    className="w-full h-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  {training.popular && (
                    <div className="absolute top-4 right-4 z-10">
                      <span className="badge !text-white bg-fitness-primary px-3 py-1">
                        Popular
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-4 left-4">
                    <span className="inline-block bg-fitness-primary text-white font-bold px-4 py-1.5 text-sm">
                      {training.price}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 w-11 h-11 bg-fitness-dark border border-white/15 flex items-center justify-center transform transition-all duration-500 group-hover:scale-110">
                    <Icon size={20} className="text-fitness-primary-light" />
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{training.title}</h3>
                  <p className="text-gray-400 mb-4">{training.description}</p>

                  <div className="space-y-2 mb-6">
                    {training.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm text-gray-300 transition-all duration-300"
                        style={{
                          transform: hoveredCard === index ? 'translateX(5px)' : 'translateX(0)',
                          opacity: hoveredCard === index ? 1 : 0.8
                        }}
                      >
                        <CheckCircle size={14} className="text-fitness-primary shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <a
                    href={whatsappLink(`Hi Marksila254! I'd like to start ${training.title} (${training.price}). When can we begin?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-4 border-t border-white/10 flex items-center justify-center gap-1.5 bg-[#25D366] px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#1ebe5b] transition-colors"
                  >
                    <MessageCircle size={16} />
                    Get Started
                  </a>
                </div>
              </div>
              );
            })}
          </div>
          )}
        </div>
      </section>

      {/* Pricing Packages — one section per service that has priced tiers set up in the admin */}
      {trainings
        .filter((t) => (t.packages?.length ?? 0) > 0)
        .map((training, sectionIndex) => {
          const packages = [...(training.packages ?? [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
          return (
            <section key={training.id} className={`py-20 ${sectionIndex % 2 === 0 ? 'bg-[#0E0E0E]' : 'section-tint'}`}>
              <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                  <div className="badge justify-center mb-4">Membership Packages</div>
                  <h2 className="text-3xl md:text-4xl font-display font-extrabold uppercase italic leading-[1.0] text-white mb-4">
                    {training.title} <span className="text-fitness-primary">Rates</span>
                  </h2>
                  <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                    Pick the package that matches your schedule and goals.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {packages.map((pkg) => (
                    <div
                      key={pkg.id ?? pkg.name}
                      className={`card-fitness !p-6 flex flex-col ${pkg.popular ? 'ring-2 ring-fitness-primary' : ''}`}
                    >
                      {pkg.popular && (
                        <span className="badge !text-white bg-fitness-primary self-start px-3 py-1 mb-4">
                          Most Popular
                        </span>
                      )}
                      <h3 className="text-xl font-bold text-white mb-1">{pkg.name}</h3>
                      {pkg.priceAmount != null && (
                        <p className="mb-5 flex items-baseline gap-1">
                          <span className="text-xs text-gray-500">KES</span>
                          <span className="text-3xl font-display font-extrabold text-fitness-primary">
                            {pkg.priceAmount.toLocaleString()}
                          </span>
                        </p>
                      )}
                      <div className="space-y-2 mb-6 flex-1">
                        {pkg.features.map((f, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm text-gray-300">
                            <CheckCircle size={14} className="text-fitness-primary shrink-0 mt-0.5" />
                            {f}
                          </div>
                        ))}
                      </div>
                      <a
                        href={whatsappLink(
                          `Hi Marksila254! I'd like to sign up for the ${pkg.name} (${training.title})${
                            pkg.priceAmount ? ` at KES ${pkg.priceAmount.toLocaleString()}` : ''
                          }.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary mt-auto w-full justify-center"
                      >
                        Get Started
                      </a>
                    </div>
                  ))}
                </div>

                <p className="text-center text-gray-500 text-sm mt-8">
                  Couple rates available — ask on WhatsApp for details.
                </p>
              </div>
            </section>
          );
        })}

      {/* Quote Band */}
      <section className="relative bg-fitness-dark py-16 md:py-20 overflow-hidden">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rotate-45 bg-fitness-primary/90" aria-hidden />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <Quote size={40} className="text-fitness-primary mx-auto mb-6 opacity-60" />
          <p className="text-xl md:text-2xl font-display font-medium text-white leading-relaxed">
            Every program here is built the same way I train myself: with real structure, honest effort, and a plan that fits your life — not the other way around.
          </p>
          <p className="mt-6 text-fitness-primary-light font-semibold">— Marksila254</p>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 section-tint relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="badge justify-center mb-4">
              How It Works
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold uppercase italic leading-[1.0] text-white mb-4">
              Simple Steps to <span className="text-fitness-primary">Success</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Begin your fitness transformation in just four easy steps.
            </p>
          </div>

          {/* Process Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((item, index) => (
              <div
                key={index}
                className="relative text-center group"
              >
                <div className="relative bg-[#0E0E0E] border border-white/10 p-8 transition-colors duration-300 group-hover:border-fitness-primary">
                  {/* Step Circle */}
                  <div className="relative inline-flex items-center justify-center w-16 h-16 mb-6 bg-fitness-primary group-hover:scale-110 transition-transform duration-500">
                    <span className="text-2xl font-bold text-white">{item.step}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-fitness-primary transition-all duration-300">{item.title}</h3>
                  <p className="text-gray-400 transition-colors duration-300">{item.description}</p>
                </div>

                {/* Arrow Connector - Desktop Only */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 left-[calc(100%+1rem)] z-20 items-center">
                    <div className="h-0.5 w-16 bg-fitness-primary"></div>
                    <ArrowRight size={20} className="text-fitness-primary -ml-1" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Ready to Transform Your Life?"
        subtitle="Contact me today to schedule your free consultation and start your journey."
        primary={{ label: 'Get Started', href: '/contact' }}
      />
    </div>
  );
}


'use client';

import { useState, useEffect } from 'react';
import Hero from "@/components/ui/Hero";
import StatsBand from "@/components/ui/StatsBand";
import CtaSection from "@/components/ui/CtaSection";
import Image from "next/image";
import Link from "next/link";
import {
  Dumbbell, Heart, Zap, Clock, Users, Award,
  ChevronRight, ArrowRight, Star, Quote,
  ArrowLeft, ArrowRight as ArrowRightIcon, Loader2,
  AlertCircle, CheckCircle, Upload, PenLine,
} from 'lucide-react';
import { testimonialService, Testimonial } from '@/app/api_services/testimonialService';
import { trainingService, Training } from '@/app/api_services/trainingService';
import { appSettingsService } from '@/app/api_services/appSettingsService';

const DEFAULT_ABOUT_IMAGE = '/images/trainer-arms-crossed.jpg';

// Features data
const features = [
  {
    icon: Dumbbell,
    title: "Modern Equipment",
    description: "State-of-the-art fitness equipment for optimal training results",
  },
  {
    icon: Heart,
    title: "Personalized Plans",
    description: "Customized workout and nutrition plans tailored to your goals",
  },
  {
    icon: Zap,
    title: "Online Support",
    description: "24/7 virtual support and guidance for your fitness journey",
  },
  {
    icon: Clock,
    title: "Flexible Schedule",
    description: "Training sessions available early morning to late evening",
  }
];

const TESTIMONIALS_PER_PAGE = 2;

export default function HomeClient() {
  const [aboutContent, setAboutContent] = useState<{ headline?: string; body?: string; imageUrl?: string }>({});

  const [trainings, setTrainings] = useState<Training[]>([]);
  const [isLoadingTrainings, setIsLoadingTrainings] = useState(true);

  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoadingTestimonials, setIsLoadingTestimonials] = useState(true);
  const [testimonialPage, setTestimonialPage] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const [tName, setTName] = useState('');
  const [tRole, setTRole] = useState('');
  const [tCompany, setTCompany] = useState('');
  const [tContent, setTContent] = useState('');
  const [tRating, setTRating] = useState(5);
  const [tPhoto, setTPhoto] = useState<File | null>(null);
  const [tPhotoPreview, setTPhotoPreview] = useState('');
  const [isSubmittingTestimonial, setIsSubmittingTestimonial] = useState(false);
  const [testimonialSubmitted, setTestimonialSubmitted] = useState(false);
  const [showTestimonialForm, setShowTestimonialForm] = useState(false);
  const [testimonialError, setTestimonialError] = useState('');

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setTestimonialError('Please choose an image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setTestimonialError('Photo must be under 5MB.');
      return;
    }
    setTestimonialError('');
    setTPhoto(file);
    setTPhotoPreview(URL.createObjectURL(file));
  };

  const handleSubmitTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setTestimonialError('');
    if (!tName.trim() || !tRole.trim() || tContent.trim().length < 20) {
      setTestimonialError('Please fill in your name, role, and at least 20 characters about your experience.');
      return;
    }
    setIsSubmittingTestimonial(true);
    try {
      await testimonialService.submitTestimonial({
        name: tName,
        role: tRole,
        company: tCompany || undefined,
        content: tContent,
        rating: tRating,
        photoFile: tPhoto,
      });
      setTestimonialSubmitted(true);
    } catch (err: any) {
      setTestimonialError(err?.message || 'Could not submit your testimonial. Please try again.');
    } finally {
      setIsSubmittingTestimonial(false);
    }
  };

  useEffect(() => {
    trainingService
      .getAllTrainings()
      .then((res) => setTrainings(trainingService.sortForDisplay(res.trainings)))
      .catch(() => setTrainings([]))
      .finally(() => setIsLoadingTrainings(false));
  }, []);

  useEffect(() => {
    appSettingsService
      .getPublic()
      .then((info) => setAboutContent(info.settings?.about || {}))
      .catch(() => setAboutContent({}));
  }, []);

  const featuredTrainings = [...trainings]
    .sort((a, b) => Number(b.popular) - Number(a.popular))
    .slice(0, 3);

  useEffect(() => {
    testimonialService
      .getAllTestimonials()
      .then((res) => setTestimonials(testimonialService.getFeaturedForDisplay(res.testimonials)))
      .catch(() => setTestimonials([]))
      .finally(() => setIsLoadingTestimonials(false));
  }, []);

  const totalTestimonialPages = Math.ceil(testimonials.length / TESTIMONIALS_PER_PAGE);
  const visibleTestimonials = testimonials.slice(
    testimonialPage * TESTIMONIALS_PER_PAGE,
    testimonialPage * TESTIMONIALS_PER_PAGE + TESTIMONIALS_PER_PAGE
  );

  useEffect(() => {
    if (!isAutoPlaying || totalTestimonialPages <= 1) return;

    const interval = setInterval(() => {
      setTestimonialPage((prev) => (prev + 1) % totalTestimonialPages);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, totalTestimonialPages]);

  const nextTestimonialPage = () => {
    if (totalTestimonialPages === 0) return;
    setIsAutoPlaying(false);
    setTestimonialPage((prev) => (prev + 1) % totalTestimonialPages);
  };

  const prevTestimonialPage = () => {
    if (totalTestimonialPages === 0) return;
    setIsAutoPlaying(false);
    setTestimonialPage((prev) => (prev - 1 + totalTestimonialPages) % totalTestimonialPages);
  };

  return (
    <>
      <Hero />

      <div className="py-10 md:py-14 bg-[#0E0E0E]">
        <StatsBand />
      </div>

      {/* About Preview Section */}
      <section className="py-20 section-tint">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -bottom-3 -right-3 w-full h-full bg-fitness-primary" aria-hidden />
              <div className="relative overflow-hidden border-4 border-white/10">
                <Image
                  src={aboutContent.imageUrl || DEFAULT_ABOUT_IMAGE}
                  alt="Fitness Trainer"
                  width={600}
                  height={750}
                  unoptimized={!!aboutContent.imageUrl}
                  className="w-full h-auto object-cover object-top hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="absolute -bottom-3 -left-3 stat-block">
                <div className="text-3xl font-display font-bold">10</div>
                <div className="text-sm">Years Experience</div>
              </div>

              <div className="absolute -top-3 -right-3 bg-[#0E0E0E] border border-white/10 p-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-fitness-primary flex items-center justify-center flex-shrink-0">
                    <Users size={28} className="text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">100+</div>
                    <div className="text-sm text-white/60">Clients</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="badge">
                Certified Personal Trainer
              </div>

              {aboutContent.headline ? (
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold uppercase italic leading-[1.0] text-white">
                  {aboutContent.headline}
                </h2>
              ) : (
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold uppercase italic leading-[1.0] text-white">
                  About <span className="text-fitness-primary">Marksila254</span>
                </h2>
              )}

              {aboutContent.body ? (
                aboutContent.body.split(/\n{2,}/).map((para, i) => (
                  <p key={i} className={i === 0 ? 'text-lg text-gray-300 leading-relaxed' : 'text-gray-400 leading-relaxed'}>
                    {para}
                  </p>
                ))
              ) : (
                <>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    Passionate about helping people transform their lives through fitness, proper nutrition, and sustainable lifestyle changes. With over 10 years of experience, I've helped hundreds of clients achieve their health and wellness goals.
                  </p>
                  <p className="text-gray-400 leading-relaxed">
                    My approach combines scientific training principles with practical nutrition guidance to create sustainable lifestyle changes that last a lifetime.
                  </p>
                </>
              )}

              <div className="pt-2">
                <Link
                  href="/about"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Learn More About Me
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#0E0E0E]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="badge justify-center mb-4">
              Why Choose Me
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold uppercase italic leading-[1.0] text-white mb-4">
              Transform With <span className="text-fitness-primary">Expert Guidance</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Professional fitness training with personalized attention to help you achieve your health and wellness goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="feature-card group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="icon-box mb-6 transition-transform duration-500 group-hover:scale-110">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Classes Section — full detail lives on /services */}
      <section className="py-20 section-tint">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="badge justify-center mb-4">
              Trending Classes
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold uppercase italic leading-[1.0] text-white mb-4">
              Choose Your <span className="text-fitness-primary">Favorite Class</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Remember, the only bad workout is the one you didn't do.
            </p>
          </div>

          {isLoadingTrainings ? (
            <div className="flex items-center justify-center py-16 text-gray-500">
              <Loader2 className="animate-spin" size={32} />
            </div>
          ) : featuredTrainings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredTrainings.map((training) => (
                <div
                  key={training.id}
                  className="card-fitness overflow-hidden group flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1F1F1F]">
                    <img
                      src={training.image}
                      alt={training.title}
                      className="w-full h-full object-cover object-[center_20%] group-hover:scale-110 transition-transform duration-500"
                    />
                    {training.popular && (
                      <span className="badge absolute top-3 right-3 bg-[#0E0E0E]/90 px-2 py-1">
                        Popular
                      </span>
                    )}
                    <div className="absolute bottom-3 left-3 bg-fitness-primary px-3 py-1.5 text-sm font-bold text-white">
                      {training.price}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{training.title}</h3>
                    <p className="text-sm text-gray-400 mb-6 flex-1 line-clamp-2">{training.description}</p>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1.5 font-bold uppercase text-sm tracking-wide text-fitness-primary hover:text-fitness-primary-light transition-colors"
                    >
                      View Class <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { icon: Dumbbell, title: 'Personal Training' },
                { icon: Users, title: 'Group Classes' },
                { icon: Heart, title: 'Nutrition Coaching' },
              ].map((service, index) => (
                <Link
                  key={index}
                  href="/services"
                  className="flex items-center gap-2 border border-white/10 bg-[#0E0E0E] px-4 py-3 hover:border-fitness-primary transition-colors duration-300"
                >
                  <service.icon size={18} className="text-fitness-primary" />
                  <span className="font-medium text-gray-300 text-sm">{service.title}</span>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="btn-secondary inline-flex items-center gap-2 whitespace-nowrap"
            >
              View All Services
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials + Share Your Story — combined into one panel instead of two stacked full sections */}
      <section className="py-20 bg-[#0E0E0E] relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern-grid opacity-60" aria-hidden />
        <div className="absolute -right-20 -top-20 h-72 w-72 rotate-45 bg-fitness-primary/5" aria-hidden />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rotate-45 bg-fitness-primary/5" aria-hidden />
        <div className="container mx-auto px-4 relative z-10">
          {(isLoadingTestimonials || testimonials.length > 0) && (
          <>
          <div className="text-center mb-16">
            <div className="badge justify-center mb-4">
              Client Testimonials
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold uppercase italic leading-[1.0] text-white mb-4">
              What <span className="text-fitness-primary">Clients Say</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Real stories from real people who transformed their lives.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            {isLoadingTestimonials ? (
              <div className="flex items-center justify-center py-16 text-gray-500">
                <Loader2 className="animate-spin" size={32} />
              </div>
            ) : visibleTestimonials.length === 1 ? (
              (() => {
                const testimonial = visibleTestimonials[0];
                return (
                  <div className="testimonial-card !p-10 md:!p-14 grid md:grid-cols-[1fr_auto] gap-10 items-center">
                    <div>
                      <Quote size={48} className="text-fitness-primary/40 mb-6" />
                      <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8">"{testimonial.content}"</p>
                      <div className="flex items-center gap-4">
                        {testimonial.photoInfo?.hasPhoto ? (
                          <img
                            src={testimonialService.getPhotoUrl(testimonial)}
                            alt={testimonial.name}
                            className="w-14 h-14 rounded-full object-cover border-2 border-fitness-primary flex-shrink-0"
                          />
                        ) : (
                          <div
                            className="w-14 h-14 rounded-full flex items-center justify-center border-2 border-fitness-primary text-white font-bold flex-shrink-0"
                            style={{ backgroundColor: testimonial.avatarColor }}
                          >
                            {testimonial.image || testimonialService.getInitials(testimonial.name)}
                          </div>
                        )}
                        <div className="text-left">
                          <div className="flex items-center gap-1 mb-1">
                            {[...Array(testimonial.rating)].map((_, r) => (
                              <Star key={r} size={14} className="fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <div className="font-bold text-white text-lg">{testimonial.name}</div>
                          <div className="text-gray-500 text-sm">{testimonial.role}</div>
                        </div>
                      </div>
                    </div>
                    {testimonial.achievement && (
                      <div className="hidden md:flex flex-col items-center justify-center text-center border-l border-white/10 pl-10 min-w-[160px]">
                        <div className="icon-box mb-4">
                          <Award size={26} />
                        </div>
                        <div className="badge !text-fitness-primary-light justify-center whitespace-nowrap">
                          {testimonial.achievement}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {visibleTestimonials.map((testimonial, i) => (
                    <div
                      key={testimonial.id ?? i}
                      className="testimonial-card !p-8 flex flex-col"
                    >
                      <Quote size={32} className="text-fitness-primary/50 mb-4" />
                      <p className="text-gray-300 leading-relaxed mb-6 flex-1">"{testimonial.content}"</p>
                      <div className="flex items-center gap-4">
                        {testimonial.photoInfo?.hasPhoto ? (
                          <img
                            src={testimonialService.getPhotoUrl(testimonial)}
                            alt={testimonial.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-fitness-primary flex-shrink-0"
                          />
                        ) : (
                          <div
                            className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-fitness-primary text-white font-bold flex-shrink-0"
                            style={{ backgroundColor: testimonial.avatarColor }}
                          >
                            {testimonial.image || testimonialService.getInitials(testimonial.name)}
                          </div>
                        )}
                        <div className="text-left">
                          <div className="flex items-center gap-1 mb-1">
                            {[...Array(testimonial.rating)].map((_, r) => (
                              <Star key={r} size={14} className="fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <div className="font-bold text-white">{testimonial.name}</div>
                          <div className="text-gray-500 text-sm">{testimonial.role}</div>
                        </div>
                        {testimonial.achievement && (
                          <div className="ml-auto badge !text-fitness-primary-light whitespace-nowrap">
                            {testimonial.achievement}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {totalTestimonialPages > 1 && (
                  <div className="flex items-center justify-center gap-4 mt-10">
                    <button
                      onClick={prevTestimonialPage}
                      className="w-11 h-11 border border-white/15 flex items-center justify-center text-gray-400 hover:border-fitness-primary hover:text-white transition-colors duration-300"
                      aria-label="Previous testimonials"
                    >
                      <ArrowLeft size={18} />
                    </button>
                    <div className="flex gap-2">
                      {Array.from({ length: totalTestimonialPages }).map((_, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setIsAutoPlaying(false);
                            setTestimonialPage(index);
                          }}
                          className="p-2 flex items-center justify-center"
                          aria-label={`Go to testimonials page ${index + 1}`}
                        >
                          <span
                            className={`h-1.5 transition-all duration-300 ${
                              index === testimonialPage
                                ? 'bg-fitness-primary w-8'
                                : 'w-3 bg-white/15 hover:bg-white/30'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={nextTestimonialPage}
                      className="w-11 h-11 border border-white/15 flex items-center justify-center text-gray-400 hover:border-fitness-primary hover:text-white transition-colors duration-300"
                      aria-label="Next testimonials"
                    >
                      <ArrowRightIcon size={18} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
          </>
          )}

          {/* Share Your Experience — public testimonial submission, pending admin approval */}
          <div className={(isLoadingTestimonials || testimonials.length > 0) ? 'mt-20 pt-20 border-t border-white/10' : ''}>
          <div className="grid lg:grid-cols-5 gap-12 lg:items-start max-w-6xl mx-auto">
            <div className="lg:col-span-2 relative lg:pt-6">
              <Quote size={120} className="absolute -top-6 -left-4 text-fitness-primary/5 hidden lg:block" aria-hidden />
              <div className="relative">
                <div className="badge mb-4">
                  Share Your Story
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-extrabold uppercase italic leading-[1.0] text-white mb-4">
                  Trained With <span className="text-fitness-primary">Marksila254?</span>
                </h2>
                <p className="text-lg text-gray-400 mb-8">
                  Tell us about your experience — approved stories get featured above.
                </p>
                {testimonials.length > 0 && (
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {testimonials.slice(0, 5).map((t, i) =>
                        t.photoInfo?.hasPhoto ? (
                          <img
                            key={t.id ?? i}
                            src={testimonialService.getPhotoUrl(t)}
                            alt={t.name}
                            className="w-11 h-11 rounded-full object-cover border-2 border-[#161616]"
                          />
                        ) : (
                          <div
                            key={t.id ?? i}
                            className="w-11 h-11 rounded-full flex items-center justify-center border-2 border-[#161616] text-white text-sm font-bold"
                            style={{ backgroundColor: t.avatarColor }}
                          >
                            {t.image || testimonialService.getInitials(t.name)}
                          </div>
                        )
                      )}
                    </div>
                    <p className="text-sm text-gray-400">
                      Join {testimonials.length}+ client{testimonials.length === 1 ? '' : 's'} who shared their transformation
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-3 bg-[#1F1F1F] p-8 md:p-10 border border-white/10">
              {testimonialSubmitted ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-fitness-primary flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Thank You!</h3>
                  <p className="text-gray-400">Your testimonial has been submitted and is pending review.</p>
                </div>
              ) : !showTestimonialForm ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-fitness-primary/10 border border-fitness-primary/30 flex items-center justify-center mx-auto mb-6">
                    <PenLine size={28} className="text-fitness-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Got a story to tell?</h3>
                  <p className="text-gray-400 mb-6 max-w-sm mx-auto">
                    It only takes a minute — share how training with Marksila254 has helped you.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowTestimonialForm(true)}
                    className="btn-primary inline-flex items-center gap-2"
                  >
                    Write a Testimonial
                    <PenLine size={16} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitTestimonial} className="space-y-5">
                  {testimonialError && (
                    <div className="p-4 bg-red-500/10 border border-red-500/30 flex items-center gap-3">
                      <AlertCircle size={20} className="text-red-400 shrink-0" />
                      <p className="text-sm text-red-300">{testimonialError}</p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={tName}
                        onChange={(e) => setTName(e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-1">Role / Occupation</label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={tRole}
                        onChange={(e) => setTRole(e.target.value)}
                        placeholder="e.g. Client, Software Engineer"
                        className="form-input"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Company (optional)</label>
                    <input
                      type="text"
                      maxLength={100}
                      value={tCompany}
                      onChange={(e) => setTCompany(e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Your Rating</label>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setTRating(i + 1)}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star className={`h-7 w-7 ${i < tRating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Your Experience</label>
                    <textarea
                      required
                      minLength={20}
                      maxLength={500}
                      rows={4}
                      value={tContent}
                      onChange={(e) => setTContent(e.target.value)}
                      placeholder="Tell us how training with Marksila254 has helped you..."
                      className="form-input"
                    />
                    <p className="text-xs text-gray-500 mt-1">{tContent.length}/500 (min 20 characters)</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Photo (optional)</label>
                    <div className="flex items-center gap-4">
                      {tPhotoPreview && (
                        <img src={tPhotoPreview} alt="" className="w-14 h-14 rounded-full object-cover border-2 border-fitness-primary" />
                      )}
                      <label className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 text-sm font-medium text-gray-300 hover:border-fitness-primary hover:text-fitness-primary transition-colors cursor-pointer">
                        <Upload size={16} />
                        {tPhoto ? 'Change Photo' : 'Upload Photo'}
                        <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                      </label>
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmittingTestimonial}
                    className="w-full btn-fitness py-4 flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {isSubmittingTestimonial ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Testimonial'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
          </div>
        </div>
      </section>

      <CtaSection
        title="Ready to Transform Your Life?"
        subtitle="Start your fitness journey today with professional guidance and personalized training programs designed just for you."
        primary={{ label: 'Get Started Today', href: '/contact' }}
        secondary={{ label: 'Explore Services', href: '/services' }}
      />
    </>
  );
}

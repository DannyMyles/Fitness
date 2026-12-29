'use client';

import { useState, useEffect } from 'react';
import { Target, Users, Award, Dumbbell, Heart, Zap, ArrowRight, Quote, Star } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import PageHero from '@/components/ui/PageHero';
import CtaSection from '@/components/ui/CtaSection';
import { appSettingsService, TeamMember } from '@/app/api_services/appSettingsService';
import { usePageBanner } from '@/app/lib/usePageBanner';

const DEFAULT_STORY_IMAGE = '/images/trainer-hoodie.jpg';

export default function AboutClient() {
  const [animatedStats, setAnimatedStats] = useState({
    years: 0,
    clients: 0,
    programs: 0,
    rating: 0
  });
  const [storyImage, setStoryImage] = useState(DEFAULT_STORY_IMAGE);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const banner = usePageBanner('about');

  useEffect(() => {
    appSettingsService
      .getPublic()
      .then((info) => {
        const url = info.settings?.about?.imageUrl;
        if (url) setStoryImage(url);
        setTeam(info.settings?.team || []);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    // Animate stats on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateStats();
          }
        });
      },
      { threshold: 0.5 }
    );

    const statsSection = document.getElementById('stats-section');
    if (statsSection) {
      observer.observe(statsSection);
    }

    return () => observer.disconnect();
  }, []);

  const animateStats = () => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    const interval = setInterval(() => {
      setAnimatedStats(prev => ({
        years: Math.min(prev.years + 10 / steps, 10),
        clients: Math.min(prev.clients + 100 / steps, 100),
        programs: Math.min(prev.programs + 6 / steps, 6),
        rating: Math.min(prev.rating + 4.9 / steps, 4.9)
      }));
    }, stepDuration);

    setTimeout(() => clearInterval(interval), duration);
  };

  const stats = [
    { icon: Award, key: 'years' as const, label: 'Years Experience', format: (v: number) => `${Math.round(v)}` },
    { icon: Users, key: 'clients' as const, label: 'Clients Trained', format: (v: number) => `${Math.round(v)}+` },
    { icon: Dumbbell, key: 'programs' as const, label: 'Training Programs', format: (v: number) => `${Math.round(v)}+` },
    { icon: Star, key: 'rating' as const, label: 'Average Rating', format: (v: number) => `${v.toFixed(1)}/5` }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Client-First',
      description: 'Every program is tailored to your unique goals, fitness level, and lifestyle.'
    },
    {
      icon: Target,
      title: 'Results Driven',
      description: 'We focus on measurable progress and sustainable results, not quick fixes.'
    },
    {
      icon: Dumbbell,
      title: 'Expert Knowledge',
      description: 'Certified training with up-to-date techniques in fitness and nutrition.'
    },
    {
      icon: Zap,
      title: 'Energy & Passion',
      description: 'Bringing enthusiasm and motivation to every session we conduct.'
    }
  ];

  return (
    <div className="pt-0">
      {/* Hero Section */}
      <PageHero
        badge={banner.eyebrow || 'Certified Personal Trainer'}
        badgeIcon={Award}
        title={banner.title || 'About Marksila254'}
        subtitle={banner.subtitle || 'Passionate about helping people transform their lives through fitness, proper nutrition, and sustainable lifestyle changes.'}
        imageUrl={banner.imageUrl}
      />

      {/* Stats Section */}
      <section id="stats-section" className="py-16 section-tint">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-[#0E0E0E] border border-white/10 hover:border-fitness-primary transition-colors duration-300"
              >
                <div className="icon-box mx-auto mb-4">
                  <stat.icon size={28} />
                </div>
                <div className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                  {stat.format(animatedStats[stat.key])}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* My Story Section */}
      <section className="py-20 bg-[#0E0E0E]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative enter-left">
              {/* Offset solid block behind the photo — a stacked, hard-edged frame */}
              <div className="absolute -bottom-3 -right-3 w-full h-full bg-fitness-primary" aria-hidden />
              <div className="relative overflow-hidden border-4 border-white/10">
                <Image
                  src={storyImage}
                  alt="Fitness Trainer"
                  width={600}
                  height={750}
                  unoptimized={storyImage !== DEFAULT_STORY_IMAGE}
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-3 -left-3 bg-[#161616] border border-white/10 p-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-fitness-primary">
                    <Award size={28} className="text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white">10</div>
                    <div className="text-sm text-white/60">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 enter-right">
              <div className="badge">
                My Fitness Journey
              </div>

              <h2 className="text-3xl md:text-4xl font-display font-extrabold uppercase italic leading-[1.0] text-white">
                Transforming Lives Through <span className="text-fitness-primary">Fitness</span>
              </h2>

              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  I started my fitness journey over a decade ago, driven by a personal transformation
                  that changed my life. What began as a personal quest for better health quickly
                  turned into a passion for helping others achieve their goals.
                </p>
                <p>
                  Through years of dedicated study, certification, and hands-on experience, I've
                  developed training methodologies that deliver real results. My approach combines
                  scientific training principles with practical nutrition guidance to create
                  sustainable lifestyle changes.
                </p>
                <p>
                  Whether you're looking to lose weight, build muscle, improve athletic performance,
                  or simply feel more energetic, I'm here to guide you every step of the way.
                </p>
              </div>

              <div className="pt-4">
                <Link href="/services" className="btn-primary inline-flex items-center gap-2">
                  Explore My Services
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Band */}
      <section className="relative bg-fitness-dark py-16 md:py-20 overflow-hidden">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rotate-45 bg-fitness-primary/90" aria-hidden />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <Quote size={40} className="text-fitness-primary mx-auto mb-6 opacity-60" />
          <p className="text-xl md:text-2xl font-display font-medium text-white leading-relaxed">
            I don't just coach workouts — I build habits that outlast the program. That's the difference between a quick fix and a real transformation.
          </p>
          <p className="mt-6 text-fitness-primary-light font-semibold">— Marksila254</p>
        </div>
      </section>

      {/* Team Section — only shown once the admin has added team members */}
      {team.length > 0 && (
        <section className="py-20 bg-[#0E0E0E]">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="badge justify-center mb-4">
                The Team
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold uppercase italic leading-[1.0] text-white mb-4">
                Meet The <span className="text-fitness-primary">Team</span>
              </h2>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                The people behind your training and coaching experience.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((member, index) => (
                <div key={index} className="feature-card group">
                  {member.imageUrl && (
                    <div className="relative -mx-8 -mt-8 mb-6 h-56 overflow-hidden">
                      <Image
                        src={member.imageUrl}
                        alt={member.name || 'Team member'}
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <h3 className="text-xl font-semibold text-white mb-1">{member.name}</h3>
                  {member.role && <p className="text-fitness-primary text-sm font-semibold uppercase tracking-wide mb-3">{member.role}</p>}
                  {member.bio && <p className="text-gray-400">{member.bio}</p>}
                  {!!member.expertise?.length && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {member.expertise.map((tag, i) => (
                        <span key={i} className="text-xs px-2 py-1 bg-[#1F1F1F] border border-white/10 text-gray-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Values Section */}
      <section className="py-20 section-tint">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="badge justify-center mb-4">
              What I Stand For
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold uppercase italic leading-[1.0] text-white mb-4">
              Core <span className="text-fitness-primary">Values</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              My core values guide every training session and every client interaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="feature-card group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="icon-box mb-6 transition-transform duration-500 group-hover:scale-110">
                  <value.icon size={28} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Ready to Start Your Transformation?"
        subtitle="Let's work together to achieve your fitness goals and create a healthier, stronger you."
        primary={{ label: 'Get Started Today', href: '/contact' }}
        secondary={{ label: 'View Services', href: '/services' }}
      />
    </div>
  );
}


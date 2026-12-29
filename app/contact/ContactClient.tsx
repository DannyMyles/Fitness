'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Phone, Mail, MapPin, Clock, Send,
  Facebook, Instagram,
  MessageCircle, Calendar,
  CheckCircle, ArrowRight, AlertCircle
} from 'lucide-react';
import { FaWhatsapp, FaTiktok } from "react-icons/fa6";
import PageHero from '@/components/ui/PageHero';
import { usePageBanner } from '@/app/lib/usePageBanner';
import { useSite, useWhatsApp } from '@/components/site/SiteProvider';
import { telHref } from '@/app/lib/site';
import { newRequestId } from '@/app/lib/enquiries';

interface Faq { id: number; question: string; answer: string; category: string | null }

const PHONE_REGEX = /^\+?[0-9\s-]{7,20}$/;

export default function ContactClient() {
  const banner = usePageBanner('contact');
  const site = useSite();
  const whatsappLink = useWhatsApp();
  const [reference, setReference] = useState('');
  const [serviceNames, setServiceNames] = useState<string[]>([]);
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const requestId = useRef(newRequestId());

  useEffect(() => {
    fetch('/api/v1/trainings')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setServiceNames((d.trainings ?? []).map((t: { title: string }) => t.title)))
      .catch(() => {});
    fetch('/api/v1/faqs')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setFaqs(d.faqs ?? []))
      .catch(() => {});
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!PHONE_REGEX.test(formData.phone.trim())) {
      setError('Please enter a valid phone number');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/v1/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, requestId: requestId.current }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || data.message || 'Failed to send message');
      }

      const data = await res.json().catch(() => ({}));
      setReference(data.reference ?? '');
      requestId.current = newRequestId();
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again or reach out via WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    site.contactPhone && {
      icon: Phone,
      title: 'Phone',
      details: [site.contactPhone],
      link: telHref(site.contactPhone) ?? '#',
      color: 'from-orange-500 to-red-500'
    },
    site.contactEmail && {
      icon: Mail,
      title: 'Email',
      details: [site.contactEmail, site.settings.secondaryEmail].filter(Boolean) as string[],
      link: `mailto:${site.contactEmail}`,
      color: 'from-green-500 to-emerald-500'
    },
    site.location && {
      icon: MapPin,
      title: 'Location',
      details: [site.location],
      link: site.settings.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.location)}`,
      color: 'from-blue-500 to-indigo-500'
    },
    site.settings.hours && {
      icon: Clock,
      title: 'Working Hours',
      details: [site.settings.hours],
      link: '#',
      color: 'from-yellow-500 to-orange-500'
    }
  ].filter(Boolean) as { icon: typeof Phone; title: string; details: string[]; link: string; color: string }[];

  const services = [...serviceNames, 'Other'];

  return (
    <div className="pt-0">
      {/* Hero Section */}
      <PageHero
        badge={banner.eyebrow || 'Get In Touch'}
        badgeIcon={MessageCircle}
        title={banner.title || 'Ready to Transform?'}
        subtitle={banner.subtitle || "Contact me today and let's discuss how I can help you achieve your fitness goals."}
        imageUrl={banner.imageUrl}
      />

      {/* Contact Info Cards */}
      <section className="py-12 -mt-16 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.link}
                className="bg-[#0E0E0E] border border-white/10 p-6 hover:border-fitness-primary transition-colors duration-300 group"
              >
                <div className="icon-box mb-4 transition-transform duration-500 group-hover:scale-110">
                  <info.icon size={28} />
                </div>
                <h3 className="font-semibold text-white mb-2">{info.title}</h3>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-gray-400 text-sm">{detail}</p>
                ))}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 section-tint">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-[#0E0E0E] border border-white/10 p-8">
              <div className="mb-6">
                <div className="badge mb-3">
                  Send a Message
                </div>
                <h2 className="text-2xl md:text-3xl font-display font-extrabold uppercase italic leading-[1.0] text-white">
                  Let's Start Your <span className="text-fitness-primary">Journey</span>
                </h2>
                <p className="text-gray-400 mt-2">Fill out the form below and I'll get back to you within 24 hours.</p>
              </div>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-fitness-primary flex items-center justify-center mx-auto mb-6 animate-scale-in">
                    <CheckCircle size={40} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-400 mb-6">
                    Thank you for reaching out. I'll get back to you as soon as possible.
                  </p>
                  {reference && (
                    <p className="-mt-3 mb-6 text-sm text-gray-500">
                      Your reference: <span className="font-mono font-semibold text-gray-800">{reference}</span>
                    </p>
                  )}
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-primary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/30 flex items-center gap-3">
                      <AlertCircle size={20} className="text-red-400 flex-shrink-0" />
                      <p className="text-sm text-red-300">{error}</p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="form-input"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        maxLength={20}
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="form-input"
                        placeholder="+254 701 437 959"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      maxLength={255}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="form-input"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Service Interested In</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="form-input"
                    >
                      <option value="" className="bg-[#161616]">Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service} className="bg-[#161616]">{service}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Your Message *</label>
                    <textarea
                      required
                      maxLength={5000}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="form-input resize-none"
                      rows={4}
                      placeholder="Tell me about your fitness goals..."
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary py-4 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Additional Info */}
            <div className="space-y-8">
              {/* Quick Contact Options */}
              <div className="relative overflow-hidden bg-fitness-primary p-8 text-white">
                <div className="absolute inset-0 opacity-[0.15] bg-pattern-dots" />

                <div className="relative z-10">
                  <h3 className="text-xl font-display font-extrabold uppercase italic mb-1">Quick Contact Options</h3>
                  <div className="w-10 h-1 bg-white/40 mb-6" />
                  <div className="space-y-4">
                    <a
                      href={whatsappLink(`Hi ${site.name}! I have a question.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-fitness-dark transition-colors duration-300 hover:bg-black"
                    >
                      <div className="w-12 h-12 bg-[#25D366] text-white flex items-center justify-center">
                        <FaWhatsapp size={24} />
                      </div>
                      <div>
                        <p className="font-semibold">WhatsApp</p>
                        <p className="text-sm text-white/70">Get instant response</p>
                      </div>
                      <ArrowRight size={20} className="ml-auto" />
                    </a>
                    <Link
                      href="/events"
                      className="flex items-center gap-4 p-4 bg-fitness-dark transition-colors duration-300 hover:bg-black"
                    >
                      <div className="w-12 h-12 bg-white/15 flex items-center justify-center">
                        <Calendar size={24} />
                      </div>
                      <div>
                        <p className="font-semibold">Book a Session</p>
                        <p className="text-sm text-white/70">Schedule your first training</p>
                      </div>
                      <ArrowRight size={20} className="ml-auto" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-[#0E0E0E] border border-white/10 p-8">
                <h3 className="text-xl font-bold text-white mb-2">Follow Me</h3>
                <p className="text-gray-400 mb-6">
                  Stay updated with fitness tips, workout videos, and special offers.
                </p>
                <div className="flex gap-4">
                  {[
                    { icon: FaTiktok, bg: 'bg-black', href: 'https://www.tiktok.com/@marksila254?_r=1&_t=ZS-98iPIkCwmXc' },
                    { icon: Instagram, bg: 'bg-[#9E1457]', href: 'https://www.instagram.com/marksila254?igsh=MXIwZHl6dWFqZWZibA%3D%3D&utm_source=qr' },
                    { icon: Facebook, bg: 'bg-blue-700', href: 'https://www.facebook.com/share/14icQAkqW4y/?mibextid=wwXIfr' },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 ${social.bg} border border-white/10 flex items-center justify-center text-white transition-colors duration-300 hover:border-fitness-primary`}
                    >
                      <social.icon size={22} />
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-[#0E0E0E]">
        <div className="container mx-auto px-4 text-center">
          <div className="badge justify-center mb-4">
            Visit My Studio
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold uppercase italic leading-[1.0] text-white mb-4">
            Come See Me <span className="text-fitness-primary">In Person</span>
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Visit my fitness studio for a consultation or to learn more about my training programs.
          </p>
          <div className="bg-[#161616] border border-white/10 h-80 relative overflow-hidden">
            <iframe
              src="https://www.google.com/maps?q=Nairobi,Kenya&output=embed"
              className="absolute inset-0 h-full w-full"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="Marksila254 studio location in Nairobi, Kenya"
            />
            <a
              href="https://www.google.com/maps/search/?api=1&query=Nairobi%2C+Kenya"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-2 bg-fitness-primary px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-fitness-primary-dark"
            >
              Open in Google Maps
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="py-20 section-tint">
          <div className="container mx-auto max-w-3xl px-4">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 badge justify-center mb-4">
                <MessageCircle size={16} />
                <span>FAQ</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold uppercase italic leading-[1.0] text-white">
                Questions, <span className="text-fitness-primary">Answered</span>
              </h2>
            </div>
            <div className="divide-y divide-white/10 border border-white/10 bg-[#0E0E0E]">
              {faqs.map((f) => (
                <details key={f.id} className="group p-5 sm:p-6 open:bg-fitness-primary/5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <ArrowRight size={18} className="shrink-0 text-fitness-primary transition-transform group-open:rotate-90" />
                  </summary>
                  <p className="mt-3 whitespace-pre-line text-gray-400">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}


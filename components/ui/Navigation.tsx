'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { ArrowUpRight, ChevronDown, LogOut, Mail, Menu, MessageCircle, Phone, ShoppingBag, User, X } from 'lucide-react';
import { useCartStore } from '@/app/lib/cartStore';
import { whatsappLink } from '@/app/lib/backend';

// The logo links home; About, Gallery and Blog live in the footer.
const links = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Shop', href: '/shop' },
  { name: 'Contact', href: '/contact' },
];

const moreLinks = [
  { name: 'About', href: '/about' },
  { name: 'Corporate', href: '/corporate' },
  { name: 'Events', href: '/events' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Blog', href: '/blog' },
];

export default function Navigation() {
  const pathname = usePathname();
  const { status } = useSession();
  const cartCount = useCartStore((s) => s.count());
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const items = hasHydrated ? cartCount : 0;
  const accountHref = status === 'authenticated' ? '/account' : '/login';
  const isHome = pathname === '/';
  const transparent = isHome && !scrolled && !open;

  return (
    <header className={isHome ? 'fixed inset-x-0 top-0 z-50' : 'sticky top-0 z-50'}>
      <div
        className={`flex items-center justify-between gap-3 border-b px-4 py-3 transition-colors duration-300 sm:px-6 lg:px-10 ${
          transparent
            ? 'border-transparent bg-transparent'
            : scrolled || open
              ? 'border-white/10 bg-[#0E0E0E]/95 backdrop-blur-md'
              : 'border-white/5 bg-[#0E0E0E]'
        }`}
      >
        <Link href="/" className="flex shrink-0 items-center" aria-label="Marksila254 home">
          <Image src="/images/logo.svg" alt="Marksila254" width={160} height={130} priority className="h-14 w-auto brightness-0 invert sm:h-16 lg:h-[4.5rem]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={`relative py-2 text-sm font-bold uppercase tracking-wide transition-colors ${
                isActive(l.href) ? 'text-fitness-primary' : 'text-gray-300 hover:text-white'
              }`}
            >
              {l.name}
              {isActive(l.href) && <span className="absolute -bottom-[1px] left-0 h-[2px] w-full bg-fitness-primary" />}
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              onClick={() => setMoreOpen((o) => !o)}
              aria-expanded={moreOpen}
              className={`relative flex items-center gap-1 py-2 text-sm font-bold uppercase tracking-wide transition-colors ${
                moreLinks.some((l) => isActive(l.href)) ? 'text-fitness-primary' : 'text-gray-300 hover:text-white'
              }`}
            >
              More
              <ChevronDown size={14} className={`transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
              {moreLinks.some((l) => isActive(l.href)) && <span className="absolute -bottom-[1px] left-0 h-[2px] w-full bg-fitness-primary" />}
            </button>
            <div
              className={`absolute right-0 top-full w-44 border border-white/10 bg-[#0E0E0E] transition-all duration-150 ${
                moreOpen ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 -translate-y-1'
              }`}
            >
              {moreLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={isActive(l.href) ? 'page' : undefined}
                  className={`block px-4 py-3 text-sm font-bold uppercase tracking-wide border-b border-white/10 last:border-b-0 transition-colors ${
                    isActive(l.href) ? 'text-fitness-primary bg-white/5' : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {l.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href={accountHref}
            aria-label={status === 'authenticated' ? 'My account' : 'Log in'}
            className="hidden p-2.5 text-gray-300 transition-colors hover:text-white sm:inline-flex"
          >
            <User size={20} />
          </Link>
          <Link
            href="/cart"
            aria-label={items > 0 ? `Cart, ${items} items` : 'Cart'}
            className="relative p-2.5 text-gray-300 transition-colors hover:text-white"
          >
            <ShoppingBag size={20} />
            {items > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center bg-fitness-primary px-1 text-[11px] font-bold text-white">
                {items}
              </span>
            )}
          </Link>
          <a
            href={whatsappLink("Hi Marksila254! I'd like to start training.")}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 hidden items-center gap-1.5 bg-fitness-primary px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-fitness-primary-dark md:inline-flex"
          >
            Join Today
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="p-2.5 text-white transition-colors hover:text-fitness-primary lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu sheet */}
      <div
        className={`fixed inset-x-0 top-[4rem] bottom-0 z-40 overflow-y-auto bg-[#0E0E0E] p-6 transition-all duration-300 lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center justify-between border-b border-white/10 py-3.5 font-display text-2xl font-extrabold uppercase italic tracking-tight ${
                isActive(l.href) ? 'text-fitness-primary' : 'text-white'
              }`}
            >
              {l.name}
              <ArrowUpRight size={20} className="text-gray-500" />
            </Link>
          ))}
          <p className="pt-5 pb-1 text-xs font-bold uppercase tracking-widest text-gray-500">More</p>
          {moreLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center justify-between border-b border-white/10 py-3 font-display text-xl font-bold uppercase tracking-tight ${
                isActive(l.href) ? 'text-fitness-primary' : 'text-gray-300'
              }`}
            >
              {l.name}
              <ArrowUpRight size={18} className="text-gray-600" />
            </Link>
          ))}
        </nav>
        <div className="mt-6 grid gap-3">
          <a
            href={whatsappLink("Hi Marksila254! I'd like to start training.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] py-3.5 font-bold uppercase tracking-wide text-white"
          >
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>
          <Link href={accountHref} className="inline-flex items-center justify-center gap-2 border border-white/20 py-3.5 font-bold uppercase tracking-wide text-white">
            <User size={18} /> {status === 'authenticated' ? 'My account' : 'Log in'}
          </Link>
          {status === 'authenticated' && (
            <button onClick={() => signOut({ callbackUrl: '/' })} className="inline-flex items-center justify-center gap-2 py-2 text-gray-400">
              <LogOut size={16} /> Log out
            </button>
          )}
        </div>
        <div className="mt-6 space-y-2 text-sm text-gray-400">
          <a href="tel:+254701437959" className="flex items-center gap-2"><Phone size={15} /> +254 701 437 959</a>
          <a href="mailto:markotundo777@gmail.com" className="flex items-center gap-2"><Mail size={15} /> markotundo777@gmail.com</a>
        </div>
      </div>
    </header>
  );
}

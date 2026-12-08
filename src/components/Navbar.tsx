import React, {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';

const NAV_LINKS = [
  {label: 'Instructor', href: '#instructor'},
  {label: 'Courses', href: '#courses'},
  {label: 'TOPIK II', href: '#methodology'},
  {label: 'Culture', href: '#experience'},
  {label: 'Enquire', href: '#enquire'},
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF8F2]/95 backdrop-blur-md border-b border-[#DFD8CA]'
          : 'bg-[#F4EFE5]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-[#252723] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#555851] transition-colors duration-150 hover:text-[#252723] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#A64B3C] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#enquire"
            className="hidden md:inline-flex items-center justify-center rounded-sm bg-[#345747] px-4 py-2 text-xs font-medium tracking-wide text-[#FAF8F2] transition-colors duration-150 hover:bg-[#264235] whitespace-nowrap shrink-0"
          >
            Register
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#DFD8CA] bg-[#FAF8F2] text-[#252723] transition-colors duration-150 hover:bg-[#EFE9DC] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#DFD8CA] bg-[#FAF8F2] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center border-b border-[#EFE9DC] px-2 text-base font-medium text-[#252723] transition-colors hover:text-[#A64B3C]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#enquire"
              onClick={handleNavClick}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#345747] px-5 py-2.5 text-sm font-medium text-[#FAF8F2] transition-colors hover:bg-[#264235]"
            >
              Register for a Course
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

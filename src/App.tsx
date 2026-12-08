/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {InstructorSection} from './components/InstructorSection';
import {CoursesSection} from './components/CoursesSection';
import {MethodologySection} from './components/MethodologySection';
import {CultureExperienceSection} from './components/CultureExperienceSection';
import {WhyAvyalieSection} from './components/WhyAvyalieSection';
import {EnrolmentSection} from './components/EnrolmentSection';
import {Footer} from './components/Footer';

export default function App() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('.reveal-section');
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      sections.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {threshold: 0.08, rootMargin: '0px 0px -32px 0px'},
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F4EFE5] text-[#252723]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#345747] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FAF8F2]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <InstructorSection />
        <CoursesSection />
        <MethodologySection />
        <CultureExperienceSection />
        <WhyAvyalieSection />
        <EnrolmentSection />
      </main>

      <Footer />
    </div>
  );
}

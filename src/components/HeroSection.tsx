import React from 'react';
import {ArrowRight} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {EditorialImage} from './EditorialImage';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#DFD8CA] hanji-surface"
    >
      {/* Subtle antique brass top architectural rule */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Statement & Primary Actions */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A64B3C]">
                {SITE_CONFIG.brandName} · Korean Language &amp; TOPIK II
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.5rem,4.5vw,4.15rem)] font-semibold leading-[1.08] tracking-tight text-[#252723]">
                Discover the Language. Embrace the Culture.
              </h1>

              <p className="mt-5 font-serif text-lg italic text-[#345747] sm:text-xl">
                {SITE_CONFIG.tagline}
              </p>

              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#555851]">
                A personalised Korean language learning and strategic TOPIK II examination
                preparation initiative led by{' '}
                <span className="font-medium text-[#252723]">
                  {SITE_CONFIG.instructorName}
                </span>
                —an experienced Korean language educator, TOPIK Level 6 holder, and PhD
                scholar in Korean Education.
              </p>

              {/* Prominent CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#courses"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#345747] px-6 py-3 text-sm font-medium text-[#FAF8F2] transition-colors duration-150 hover:bg-[#264235] whitespace-nowrap shrink-0"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#instructor"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#252723] bg-transparent px-6 py-3 text-sm font-medium text-[#252723] transition-colors duration-150 hover:bg-[#252723] hover:text-[#FAF8F2] whitespace-nowrap shrink-0"
                >
                  Meet Your Instructor
                </a>
              </div>
            </div>

            {/* Quiet Unboxed Institutional Context Strip */}
            <div className="mt-10 border-t border-[#DFD8CA] pt-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#555851]">
                <span className="font-medium text-[#252723]">TOPIK Level 6 Certified</span>
                <span aria-hidden="true">·</span>
                <span>Korean Language Educator</span>
                <span aria-hidden="true">·</span>
                <span>PhD Scholar in Korean Education</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hanok Architectural Photography & Hanbok Portrait Frame */}
          <div className="relative flex flex-col justify-between lg:col-span-6">
            <div className="relative h-full min-h-[360px] sm:min-h-[440px]">
              {/* Primary Architectural Hanok Courtyard Backdrop */}
              <div className="h-full w-full border border-[#B99A62]/60 bg-[#FAF8F2] p-2">
                <EditorialImage
                  src={SITE_CONFIG.images.heroCourtyard}
                  alt="Traditional Korean Hanok courtyard with curved roof tiles and pine timber beams in morning light"
                  className="h-full min-h-[340px] w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>

              {/* Subtle Hanbok Portrait Inset */}
              <div className="mt-4 sm:absolute sm:bottom-5 sm:left-5 sm:mt-0 sm:w-48 border border-[#B99A62] bg-[#FAF8F2] p-1.5 shadow-sm">
                <EditorialImage
                  src={SITE_CONFIG.images.instructorPortrait}
                  alt={`${SITE_CONFIG.instructorName} wearing traditional Korean Hanbok`}
                  isInstructorPortrait
                  className="aspect-[3/4] w-full"
                  imgClassName="object-cover object-[50%_60%]"
                />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-[#555851]">
              <span className="font-serif italic">
                Traditional Hanok Architecture &amp; Personalised Korean Instruction
              </span>
              <span className="font-kr text-[#345747]">한국어 교육</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

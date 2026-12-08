import React from 'react';
import {SITE_CONFIG} from '../config/siteConfig';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#252723] text-[#FAF8F2]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#FAF8F2]/15 pb-12 md:grid-cols-12">
          {/* Brand & Hangul Seal */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#B99A62]/70 text-center"
              >
                <span className="font-kr text-sm font-semibold tracking-widest text-[#D9A84E]">
                  한글
                </span>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold tracking-tight text-[#FAF8F2]">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="text-xs text-[#FAF8F2]/75">
                  Korean Language Learning &amp; TOPIK Preparation
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-[44ch] text-xs leading-relaxed text-[#FAF8F2]/70">
              Independent Korean language instruction and strategic TOPIK II preparation
              led by {SITE_CONFIG.instructorName}. Not officially affiliated with Jawaharlal
              Nehru University, the Korean Cultural Centre, or the Korean Education Centre.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#B99A62]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F2]/80">
              <li>
                <a href="#instructor" className="transition-colors hover:text-[#FAF8F2]">
                  Meet Your Instructor
                </a>
              </li>
              <li>
                <a href="#courses" className="transition-colors hover:text-[#FAF8F2]">
                  Courses
                </a>
              </li>
              <li>
                <a href="#methodology" className="transition-colors hover:text-[#FAF8F2]">
                  TOPIK II Methodology
                </a>
              </li>
              <li>
                <a href="#experience" className="transition-colors hover:text-[#FAF8F2]">
                  Learning Experience
                </a>
              </li>
              <li>
                <a href="#enquire" className="transition-colors hover:text-[#FAF8F2]">
                  Enquire / Register
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#B99A62]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F2]/80">
              <li>
                Instagram:{' '}
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#B99A62]/60 underline-offset-4 transition-colors hover:text-[#FAF8F2]"
                >
                  {SITE_CONFIG.contact.instagramHandle}
                </a>
              </li>
              <li>
                Email:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="underline decoration-[#FAF8F2]/30 underline-offset-4 transition-colors hover:text-[#FAF8F2]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="text-xs text-[#FAF8F2]/65">
                {SITE_CONFIG.contact.teachingModeNote}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#FAF8F2]/60 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="font-kr text-[#FAF8F2]/55">
            한국어와 문화를 잇는 배움 · Korean Language &amp; Culture
          </p>
        </div>
      </div>
    </footer>
  );
};

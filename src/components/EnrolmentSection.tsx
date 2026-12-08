import React from 'react';
import {ArrowUpRight, Instagram, Mail} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';

export const EnrolmentSection: React.FC = () => {
  return (
    <section
      id="enquire"
      className="reveal-section border-b border-[#DFD8CA] hanji-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border border-[#B99A62]/70 bg-[#FAF8F2] p-7 sm:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A64B3C]">
                Enrolment &amp; Enquiries
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#252723] sm:text-4xl">
                Begin Your Korean Studies or Register for TOPIK II
              </h2>
              <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[#555851]">
                Choose the registration form matching your current goal, or submit a
                general enquiry to ask about upcoming batch availability and course
                guidance.
              </p>

              {/* Direct Instagram & Contact Details */}
              <div className="mt-8 space-y-3 border-t border-[#DFD8CA] pt-6 text-sm text-[#555851]">
                <div className="flex items-center gap-3">
                  <Instagram
                    className="h-4 w-4 shrink-0 text-[#A64B3C]"
                    aria-hidden="true"
                  />
                  <span>
                    Instagram:{' '}
                    <a
                      href={SITE_CONFIG.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#252723] underline decoration-[#B99A62] underline-offset-4 transition-colors hover:text-[#A64B3C]"
                    >
                      {SITE_CONFIG.contact.instagramHandle}
                    </a>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#345747]"
                    aria-hidden="true"
                  />
                  <span>
                    Email:{' '}
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="font-medium text-[#252723] underline decoration-[#DFD8CA] underline-offset-4 transition-colors hover:text-[#345747]"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Action Stack: Google Forms Registration Buttons */}
            <div className="flex flex-col gap-4 lg:col-span-6">
              <a
                href={SITE_CONFIG.forms.basicCourseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[60px] items-center justify-between gap-4 border border-[#DFD8CA] bg-[#F4EFE5] px-6 py-4 transition-colors duration-150 hover:border-[#252723] hover:bg-[#FAF8F2]"
              >
                <div>
                  <span className="block text-xs font-medium tracking-wider uppercase text-[#A64B3C]">
                    Beginner Foundation
                  </span>
                  <span className="mt-0.5 block font-serif text-xl font-semibold text-[#252723]">
                    Korean Basic Course Registration
                  </span>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[#252723] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={SITE_CONFIG.forms.topikIIUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[60px] items-center justify-between gap-4 border border-[#264235] bg-[#345747] px-6 py-4 text-[#FAF8F2] transition-colors duration-150 hover:bg-[#264235]"
              >
                <div>
                  <span className="block text-xs font-medium tracking-wider uppercase text-[#D9A84E]">
                    듣기 · 읽기 · 쓰기
                  </span>
                  <span className="mt-0.5 block font-serif text-xl font-semibold text-[#FAF8F2]">
                    TOPIK II Preparation Registration
                  </span>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[#FAF8F2] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={SITE_CONFIG.forms.generalEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[56px] items-center justify-between gap-4 border border-[#DFD8CA] bg-transparent px-6 py-3.5 transition-colors duration-150 hover:border-[#526F8C] hover:bg-[#F4EFE5]"
              >
                <div>
                  <span className="block text-sm font-semibold text-[#252723]">
                    General Enquiry
                  </span>
                  <span className="block text-xs text-[#555851]">
                    Questions on course suitability or upcoming schedules
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#526F8C] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

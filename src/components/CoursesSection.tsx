import React from 'react';
import {ArrowUpRight, Check} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';

const BASIC_POINTS = [
  'Designed for students beginning their Korean language journey',
  'Introduces Hangul and Korean pronunciation systematically',
  'Builds foundational vocabulary and essential grammar',
  'Develops basic sentence formation and everyday communication',
  'Learning outcomes are approximately equivalent to TOPIK Level 1',
];

const TOPIK_SECTIONS = [
  {kr: '듣기', en: 'Listening'},
  {kr: '읽기', en: 'Reading'},
  {kr: '쓰기', en: 'Writing'},
];

const TOPIK_POINTS = [
  'Practising systematically with previous-year TOPIK II question papers',
  'Understanding the complete TOPIK II question paper architecture',
  'Analysing and predicting recurring question types and patterns',
  'Developing targeted strategies for listening, reading, and writing',
  'Reducing time spent per question and improving answer accuracy',
];

export const CoursesSection: React.FC = () => {
  return (
    <section
      id="courses"
      className="reveal-section border-b border-[#DFD8CA] hanji-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A64B3C]">
            Academic Offerings
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#252723] sm:text-4xl lg:text-[2.75rem]">
            Two Distinct Paths in Korean Study
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#555851]">
            Courses are kept clearly separate—whether you are reading Hangul for the
            very first time or preparing strategically for TOPIK II.
          </p>
        </div>

        {/* Two Distinct Course Cards */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
          {/* CARD 1: Korean Basic Course */}
          <article className="flex flex-col justify-between border border-[#DFD8CA] bg-[#FAF8F2] p-7 sm:p-9">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFD8CA] pb-4 text-xs text-[#555851]">
                <span className="font-medium tracking-wider uppercase text-[#A64B3C]">
                  Foundational Course
                </span>
                <span>Hangul · Pronunciation · Everyday Korean</span>
              </div>

              <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-[#252723] sm:text-3xl">
                Korean Basic Course — Begin Your Korean Journey
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#555851]">
                A supportive, structured starting point for absolute beginners seeking a
                strong foundation in reading, speaking, and understanding everyday Korean.
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#EFE9DC] pt-6">
                {BASIC_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#252723]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#345747]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Crucial Clarification Box (hairline border, no thick left bar) */}
              <div className="mt-7 border border-[#A64B3C]/35 bg-[#F4EFE5] p-4">
                <p className="text-xs font-semibold tracking-wide uppercase text-[#A64B3C]">
                  Important Course Distinction
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#252723]">
                  This is a foundational Korean language course and is{' '}
                  <strong>not</strong> a TOPIK I examination-preparation course.
                  Students do not receive an official TOPIK certificate through this
                  course.
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-[#DFD8CA] pt-6">
              <a
                href={SITE_CONFIG.forms.basicCourseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-[#252723] bg-[#252723] px-5 py-3 text-sm font-medium text-[#FAF8F2] transition-colors duration-150 hover:bg-[#3A3D37] sm:w-auto"
              >
                <span>Enquire / Register</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* CARD 2: TOPIK II Preparation */}
          <article className="flex flex-col justify-between border border-[#264235] bg-[#345747] p-7 text-[#FAF8F2] sm:p-9">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF8F2]/20 pb-4 text-xs text-[#FAF8F2]/80">
                <span className="font-medium tracking-wider uppercase text-[#D9A84E]">
                  Examination Preparation
                </span>
                <span>Led by a TOPIK Level 6 Instructor</span>
              </div>

              <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-[#FAF8F2] sm:text-3xl">
                TOPIK II — Strategic Examination Preparation
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#FAF8F2]/85">
                An examination-oriented programme focusing on question-solving techniques
                and section strategies rather than teaching vocabulary and grammar
                separately for every question.
              </p>

              {/* Prominent Three Examination Sections */}
              <div className="mt-6 grid grid-cols-3 gap-3 border-y border-[#FAF8F2]/20 py-4">
                {TOPIK_SECTIONS.map((sec, idx) => (
                  <div
                    key={sec.en}
                    className={`text-center ${
                      idx === 1 ? 'border-x border-[#FAF8F2]/20 px-2' : ''
                    }`}
                  >
                    <span className="block font-kr text-xl font-semibold text-[#D9A84E] sm:text-2xl">
                      {sec.kr}
                    </span>
                    <span className="mt-1 block text-xs tracking-wide text-[#FAF8F2]/90">
                      {sec.en}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-[#FAF8F2]/80">
                All three sections—Listening, Reading, and Writing—are covered for every
                batch.
              </p>

              <ul className="mt-5 space-y-3">
                {TOPIK_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-[#FAF8F2]/95"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A84E]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#FAF8F2]/20 pt-6">
              <a
                href={SITE_CONFIG.forms.topikIIUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#FAF8F2] px-5 py-3 text-sm font-medium text-[#252723] transition-colors duration-150 hover:bg-[#EFE9DC] sm:w-auto"
              >
                <span>Enquire / Register</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

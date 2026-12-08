import React from 'react';

const STRENGTHS = [
  {
    index: '01',
    title: 'TOPIK Level 6 Achievement',
    detail:
      'Learn directly from an instructor who holds TOPIK Level 6—the highest proficiency certification in the Test of Proficiency in Korean.',
  },
  {
    index: '02',
    title: 'Korean Cultural Centre Experience',
    detail:
      'Informed by hands-on classroom teaching experience as a Korean Language Teacher at the Korean Cultural Centre from 2023 to 2025.',
  },
  {
    index: '03',
    title: 'Korean Education Centre Experience',
    detail:
      'Grounded in ongoing instructional practice as a Korean Language Teacher at the Korean Education Centre from 2025 to the present.',
  },
  {
    index: '04',
    title: 'Academic Specialisation in Korean Education',
    detail:
      'Guided by doctoral research as a PhD scholar in Korean Education at Jawaharlal Nehru University, New Delhi, India.',
  },
  {
    index: '05',
    title: 'Focused TOPIK II Examination Strategies',
    detail:
      'Rather than treating every question as isolated vocabulary, training emphasises past-paper patterns, time management, and strategic decision-making across Listening, Reading, and Writing.',
  },
];

export const WhyAvyalieSection: React.FC = () => {
  return (
    <section
      id="why-avyalie"
      className="reveal-section border-b border-[#DFD8CA] bg-[#FAF8F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A64B3C]">
              Academic Credibility &amp; Personalised Mentorship
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#252723] sm:text-4xl">
              Why Learn with Avyalie?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#555851] sm:text-base">
              An independent tutoring initiative combining classroom teaching depth,
              doctoral scholarship in Korean Education, and clear examination strategy.
            </p>
          </div>

          {/* Right Statistic-Free Feature Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {STRENGTHS.map((item, idx) => (
              <div
                key={item.index}
                className={`border border-[#DFD8CA] bg-[#F4EFE5] p-6 transition-colors duration-150 hover:border-[#B99A62] ${
                  idx === STRENGTHS.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#DFD8CA] pb-3">
                  <span className="font-serif text-xl font-semibold text-[#345747] tabular-nums">
                    {item.index}
                  </span>
                  <span className="h-1.5 w-1.5 bg-[#B99A62]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#252723]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555851]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

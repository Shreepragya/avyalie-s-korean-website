import React, {useState} from 'react';

interface ExamComponent {
  id: 'listening' | 'reading' | 'writing';
  kr: string;
  en: string;
  accentColor: string;
  focus: string;
  strategyNote: string;
}

const EXAM_COMPONENTS: ExamComponent[] = [
  {
    id: 'listening',
    kr: '듣기',
    en: 'Listening',
    accentColor: '#A64B3C',
    focus: 'Anticipating context & catching key discourse markers',
    strategyNote:
      'Train with authentic previous-year audio patterns to identify speaker intent, conversational turns, and main arguments quickly under single-play examination pacing.',
  },
  {
    id: 'reading',
    kr: '읽기',
    en: 'Reading',
    accentColor: '#526F8C',
    focus: 'Structural scanning & rapid elimination of distractors',
    strategyNote:
      'Instead of translating every word, analyse recurring TOPIK II passage structures, question stems, and logical connectors to reduce reading time per item.',
  },
  {
    id: 'writing',
    kr: '쓰기',
    en: 'Writing',
    accentColor: '#B99A62',
    focus: 'Targeted task structure & clear academic expression',
    strategyNote:
      'Approach short-answer prompts, data interpretation, and argumentative essays through proven structural templates and past-paper evaluation criteria.',
  },
];

const METHODOLOGY_STEPS = [
  {
    num: '01',
    title: 'Understand the examination structure.',
    detail:
      'Gain clarity on how TOPIK II questions progress in difficulty across Listening, Reading, and Writing so you know what each section demands.',
  },
  {
    num: '02',
    title: 'Practise previous-year question papers.',
    detail:
      'Work consistently with past TOPIK II examination papers to build familiarity with authentic wording, pacing, and academic register.',
  },
  {
    num: '03',
    title: 'Analyse recurring question patterns.',
    detail:
      'Identify how specific question types repeat across examination sittings and learn to predict what each prompt is testing.',
  },
  {
    num: '04',
    title: 'Develop section-specific strategies.',
    detail:
      'Apply distinct solving techniques for 듣기 (Listening), 읽기 (Reading), and 쓰기 (Writing) rather than treating every question as a vocabulary exercise.',
  },
  {
    num: '05',
    title: 'Improve time management.',
    detail:
      'Practise pacing methods designed to shorten the time spent on individual questions while leaving room for careful review.',
  },
  {
    num: '06',
    title: 'Strengthen examination decision-making.',
    detail:
      'Build calm judgment under timed conditions—knowing how to narrow options accurately and allocate effort where it counts most.',
  },
];

export const MethodologySection: React.FC = () => {
  const [activeId, setActiveId] = useState<ExamComponent['id']>('listening');
  const activeComponent =
    EXAM_COMPONENTS.find((item) => item.id === activeId) ?? EXAM_COMPONENTS[0];

  return (
    <section
      id="methodology"
      className="reveal-section border-b border-[#DFD8CA] bg-[#FAF8F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A64B3C]">
              TOPIK II Preparation Methodology
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#252723] sm:text-4xl lg:text-[2.75rem]">
              Prepare Strategically. Approach TOPIK II with Confidence.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#555851] sm:text-base">
              Success in TOPIK II depends on more than isolated memorisation. Every batch
              covers all three examination sections through strategy-driven practice
              with previous-year papers.
            </p>
          </div>
        </div>

        {/* Three Examination Sections (Interactive Selector + Heritage Palette) */}
        <div className="mt-12">
          <div
            role="tablist"
            aria-label="TOPIK II Examination Sections"
            className="grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {EXAM_COMPONENTS.map((comp) => {
              const isSelected = comp.id === activeId;
              return (
                <button
                  key={comp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(comp.id)}
                  className={`group flex flex-col justify-between border text-left transition-colors duration-150 p-6 ${
                    isSelected
                      ? 'border-[#252723] bg-[#F4EFE5]'
                      : 'border-[#DFD8CA] bg-[#FAF8F2] hover:bg-[#F4EFE5]/70'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className="h-1 w-10 transition-all duration-200 group-hover:w-14"
                      style={{backgroundColor: comp.accentColor}}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium text-[#555851]">
                      TOPIK II Section
                    </span>
                  </div>
                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="font-kr text-3xl font-semibold text-[#252723]">
                      {comp.kr}
                    </span>
                    <span className="font-serif text-2xl font-medium text-[#252723]">
                      — {comp.en}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#555851]">
                    {comp.focus}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Focused Strategy Readout */}
          <div
            role="tabpanel"
            className="mt-4 border border-[#DFD8CA] bg-[#F4EFE5] px-6 py-5 sm:flex sm:items-center sm:justify-between sm:gap-8"
          >
            <div className="flex items-baseline gap-3 shrink-0">
              <span className="font-kr text-xl font-semibold text-[#345747]">
                {activeComponent.kr}
              </span>
              <span className="font-serif text-lg font-semibold text-[#252723]">
                {activeComponent.en} Strategy
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#555851] sm:mt-0">
              {activeComponent.strategyNote}
            </p>
          </div>
        </div>

        {/* Six-Step Editorial Timeline */}
        <div className="mt-14 border-t border-[#DFD8CA] pt-10">
          <h3 className="font-serif text-2xl font-semibold text-[#252723]">
            Six Pillars of Examination Preparation
          </h3>
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {METHODOLOGY_STEPS.map((step) => (
              <div
                key={step.num}
                className="border-t border-[#DFD8CA] pt-5 transition-colors duration-150 hover:border-[#B99A62]"
              >
                <span className="font-serif text-2xl font-semibold text-[#A64B3C] tabular-nums">
                  {step.num}.
                </span>
                <h4 className="mt-2 text-base font-semibold text-[#252723]">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#555851]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

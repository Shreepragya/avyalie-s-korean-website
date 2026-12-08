import React, {useState} from 'react';
import {SITE_CONFIG} from '../config/siteConfig';
import {EditorialImage} from './EditorialImage';

interface CultureCard {
  id: string;
  label: string;
  hangul: string;
  romanisation: string;
  meaning: string;
  note: string;
}

const EXPRESSIONS: CultureCard[] = [
  {
    id: 'hangul',
    label: 'Hangul Foundation',
    hangul: '한글',
    romanisation: 'Han-geul',
    meaning: 'The Korean alphabet',
    note: 'Created in the 15th century with scientific visual symmetry—vowels reflect heaven, earth, and humanity, while consonants mirror speech organs.',
  },
  {
    id: 'greeting',
    label: 'Everyday Respect',
    hangul: '안녕하세요',
    romanisation: 'An-nyeong-ha-se-yo',
    meaning: 'Hello / Are you at peace?',
    note: 'Korean politeness levels are woven into verb endings, connecting social harmony and relationship awareness directly to grammar.',
  },
  {
    id: 'diligence',
    label: 'Scholarly Spirit',
    hangul: '배움의 즐거움',
    romanisation: 'Bae-um-ui jeul-geo-um',
    meaning: 'The joy of learning',
    note: 'Consistent reading, attentive listening, and thoughtful writing turn complex examination passages into familiar territory.',
  },
];

export const CultureExperienceSection: React.FC = () => {
  const [selectedExpr, setSelectedExpr] = useState<string>(EXPRESSIONS[0].id);
  const current =
    EXPRESSIONS.find((item) => item.id === selectedExpr) ?? EXPRESSIONS[0];

  return (
    <section
      id="experience"
      className="reveal-section border-b border-[#DFD8CA] hanji-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A64B3C]">
            Language &amp; Cultural Context
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#252723] sm:text-4xl lg:text-[2.75rem]">
            The Korean Learning Experience
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#555851]">
            Language lives within its culture. Lessons weave together clear Hangul
            typography, natural expressions, structured study materials, and respect for
            Korean cultural heritage.
          </p>
        </div>

        {/* Visual Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Curated Cultural & Architectural Photography */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="sm:col-span-2 border border-[#DFD8CA] bg-[#FAF8F2] p-2.5">
              <EditorialImage
                src={SITE_CONFIG.images.studyDesk}
                alt="Korean scholar study desk with hanji paper, stone inkstone, calligraphy brush, notebook, and celadon teacup"
                className="aspect-[16/10] w-full"
                caption="Fig. 02 — Guided study materials, structured notes, and attentive reading practice"
              />
            </div>

            <div className="border border-[#DFD8CA] bg-[#FAF8F2] p-2.5">
              <EditorialImage
                src={SITE_CONFIG.images.woodenLattice}
                alt="Traditional Korean Hanok wooden lattice doors with warm morning light on hanji paper"
                className="aspect-[4/3] w-full"
                caption="Fig. 03 — Changhoji woodwork & architectural proportion"
              />
            </div>

            <div className="border border-[#DFD8CA] bg-[#FAF8F2] p-2.5">
              <EditorialImage
                src={SITE_CONFIG.images.dancheongEaves}
                alt="Traditional Korean Dancheong painted wooden eaves in jade green, terracotta red, slate blue, and ochre"
                className="aspect-[4/3] w-full"
                caption="Fig. 04 — Dancheong colour harmony in Korean heritage"
              />
            </div>
          </div>

          {/* Right: Interactive Hangul & Expression Monograph Card */}
          <div className="flex flex-col justify-between border border-[#DFD8CA] bg-[#FAF8F2] p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[#DFD8CA] pb-4 text-xs text-[#555851]">
                <span className="font-medium tracking-wider uppercase text-[#345747]">
                  Hangul &amp; Expression Study
                </span>
                <span className="font-kr">훈민정음</span>
              </div>

              {/* Interactive Selector Buttons */}
              <div
                role="tablist"
                aria-label="Korean expression study examples"
                className="mt-5 flex flex-wrap gap-2"
              >
                {EXPRESSIONS.map((item) => {
                  const active = item.id === selectedExpr;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedExpr(item.id)}
                      className={`min-h-[40px] border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                        active
                          ? 'border-[#345747] bg-[#345747] text-[#FAF8F2]'
                          : 'border-[#DFD8CA] bg-[#F4EFE5] text-[#252723] hover:border-[#345747]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Hangul Typographic Showcase */}
              <div className="mt-8 border border-[#DFD8CA] bg-[#F4EFE5] px-6 py-9 text-center changsal-grid">
                <p className="font-kr text-4xl font-semibold tracking-wide text-[#252723] sm:text-5xl">
                  {current.hangul}
                </p>
                <p className="mt-4 font-serif text-lg italic text-[#A64B3C]">
                  {current.romanisation}
                </p>
                <p className="mt-1 text-sm font-medium text-[#345747]">
                  “{current.meaning}”
                </p>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#555851]">
                {current.note}
              </p>
            </div>

            <div className="mt-8 border-t border-[#DFD8CA] pt-5 text-xs leading-relaxed text-[#555851]">
              Every session balances linguistic precision with cultural nuance—helping
              beginners read Hangul naturally and helping TOPIK II candidates grasp
              formal academic Korean.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import {SITE_CONFIG} from '../config/siteConfig';
import {EditorialImage} from './EditorialImage';

const CREDENTIALS = [
  {
    period: '2025 – Present',
    role: 'Korean Language Teacher',
    institution: 'Korean Education Centre',
  },
  {
    period: '2023 – 2025',
    role: 'Korean Language Teacher',
    institution: 'Korean Cultural Centre',
  },
  {
    period: 'Doctoral Research',
    role: 'PhD Scholar in Korean Education',
    institution: 'Jawaharlal Nehru University, New Delhi, India',
  },
  {
    period: 'Proficiency',
    role: 'TOPIK Level 6 Certification',
    institution: 'Highest level of the Test of Proficiency in Korean',
  },
];

export const InstructorSection: React.FC = () => {
  return (
    <section
      id="instructor"
      className="reveal-section border-b border-[#DFD8CA] bg-[#FAF8F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Instructor Portrait in Traditional Hanbok */}
          <div className="lg:col-span-5">
            <div className="h-full border border-[#B99A62]/70 bg-[#F4EFE5] p-3">
              <EditorialImage
                src={SITE_CONFIG.images.instructorPortrait}
                alt={`${SITE_CONFIG.instructorName} wearing traditional Korean Hanbok`}
                isInstructorPortrait
                className="aspect-[3/4] h-full w-full"
                imgClassName="object-cover object-center"
              />
            </div>
          </div>

          {/* Right: Editorial Biography & Academic Ledger */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A64B3C]">
                About the Instructor
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#252723] sm:text-4xl lg:text-[2.75rem]">
                Meet Your Korean Language Mentor
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#555851] max-w-[64ch]">
                <p>
                  <strong className="font-semibold text-[#252723]">
                    {SITE_CONFIG.instructorName}
                  </strong>{' '}
                  is a Korean language educator and researcher dedicated to helping
                  learners approach Korean with both linguistic clarity and genuine
                  cultural appreciation. Holding{' '}
                  <strong className="font-medium text-[#252723]">
                    TOPIK Level 6 certification
                  </strong>
                  , she brings advanced command of the Korean language together with
                  structured pedagogical training.
                </p>
                <p>
                  Her teaching background includes serving as a Korean Language Teacher
                  at the Korean Cultural Centre from 2023 to 2025, and at the Korean
                  Education Centre from 2025 to the present. Alongside classroom
                  instruction, she is currently pursuing a{' '}
                  <strong className="font-medium text-[#252723]">
                    PhD in Korean Education at Jawaharlal Nehru University
                  </strong>{' '}
                  in New Delhi, India—grounding her lessons in how learners acquire
                  Korean grammar, comprehension, and examination strategy.
                </p>
              </div>

              {/* Clean Academic & Teaching Ledger */}
              <dl className="mt-8 divide-y divide-[#DFD8CA] border-y border-[#DFD8CA]">
                {CREDENTIALS.map((item) => (
                  <div
                    key={item.role + item.institution}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-xs font-medium tracking-wider uppercase text-[#345747] tabular-nums sm:col-span-4 sm:pt-0.5">
                      {item.period}
                    </dt>
                    <dd className="sm:col-span-8">
                      <span className="block text-sm font-semibold text-[#252723]">
                        {item.role}
                      </span>
                      <span className="block text-sm text-[#555851]">
                        {item.institution}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Independence Clarification */}
            <p className="mt-6 text-xs leading-relaxed text-[#555851]">
              Note: Avyalie&apos;s Korean is an independent educational initiative led by{' '}
              {SITE_CONFIG.instructorName} and is not officially affiliated with Jawaharlal
              Nehru University, the Korean Cultural Centre, or the Korean Education Centre.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Site Configuration for Avyalie's Korean
 */

export const SITE_CONFIG = {
  brandName: "Avyalie's Korean",
  tagline: 'Discover Korean. Experience the Culture. Master the Language.',
  instructorName: 'Awyaya Chaturvedi',

  forms: {
    basicCourseUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfHJvHjYPOoKDT-OI23hQ-5B-pTv6d6JgmypNywe62gd8fGLg/closedform?utm_source=ig&utm_medium=social&utm_content=link_in_bio',
    topikIIUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfHJvHjYPOoKDT-OI23hQ-5B-pTv6d6JgmypNywe62gd8fGLg/closedform?utm_source=ig&utm_medium=social&utm_content=link_in_bio',
    generalEnquiryUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfHJvHjYPOoKDT-OI23hQ-5B-pTv6d6JgmypNywe62gd8fGLg/closedform?utm_source=ig&utm_medium=social&utm_content=link_in_bio',
  },

  contact: {
    instagramHandle: '@avyalily',
    instagramUrl: 'https://www.instagram.com/avyalily/',
    email: 'omphac97@gmail.com',
    teachingModeNote: 'Online Live Batches & Guided Practice',
  },

  images: {
   
  images:  {
    instructorPortrait: `${import.meta.env.BASE_URL}assets/images/awyaya-chaturvedi-hanbok.jpeg`,
    heroCourtyard: `${import.meta.env.BASE_URL}src/assets/images/hanok_courtyard_hero_1796715783917.jpg`,
    woodenLattice: `${import.meta.env.BASE_URL}src/assets/images/hanok_wooden_lattice_1796715783707.jpg`,
    studyDesk: `${import.meta.env.BASE_URL}src/assets/images/korean_study_desk_1796715785867.jpg`,
    dancheongEaves: `${import.meta.env.BASE_URL}src/assets/images/dancheong_eaves_detail_1796715784091.jpg`,
  },

} as const;

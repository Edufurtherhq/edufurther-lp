import type { Mentor, MentorStory, Review } from '@/lib/backend';
import type { SiteStats } from '@/lib/format';

/** Invented people, for tests and stories. Never a real name or face: this repo is public. */

const drawing = (ground: string, skin: string, top: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="${ground}"/><path d="M40 500c0-110 70-160 160-160s160 50 160 160z" fill="${top}"/><circle cx="200" cy="210" r="92" fill="${skin}"/></svg>`,
  )}`;

export const amaka: Mentor = {
  handle: 'amaka-example',
  firstName: 'Amaka',
  name: 'Amaka Example',
  initials: 'AE',
  photo: drawing('#d9e8d4', '#7a4b32', '#24505c'),
  focus: { x: 0.5, y: 0.35 },
  country: 'United Kingdom',
  degree: "Master's",
  field: 'Public Health',
  school: 'Alder University',
  areas: ['SOP and essay reviews', 'Interview practice', 'Visa steps', 'Funding'],
  award: 'Alder Global Scholarship 2025',
  rating: 4.8,
  reviews: 20,
  sessions: 103,
  nextFree: new Date(Date.now() + 86_400_000).toISOString(),
};

export const mentors: readonly Mentor[] = [
  amaka,
  {
    ...amaka,
    handle: 'kofi-example',
    firstName: 'Kofi',
    name: 'Kofi Example-Longsurname',
    initials: 'KE',
    photo: drawing('#f3dcc4', '#5b3726', '#8a3b2e'),
    country: 'Germany',
    degree: 'Ph.D',
    field: 'Data Science and Analytics',
    school: 'Birch Technological University',
    areas: ['SOP and essay reviews', 'Grad school strategy'],
    award: null,
    reviews: 1,
    sessions: 1,
  },
  {
    ...amaka,
    handle: 'noor-example',
    firstName: 'Noor',
    name: 'Noor Example',
    initials: 'NE',
    photo: null,
    focus: null,
    country: 'Ireland',
    school: 'Cedar Institute',
    areas: ['SOP and essay reviews'],
    award: null,
    rating: null,
    reviews: 0,
    sessions: 0,
  },
  {
    ...amaka,
    handle: 'sam-example',
    firstName: 'Sam',
    name: 'Sam Example',
    initials: 'SE',
    photo: drawing('#d5dff2', '#c99572', '#3b3f73'),
    country: null,
    degree: null,
    field: null,
    school: null,
    areas: [],
    award: null,
    sessions: 0,
  },
];

/** One long enough to be cut, one short, and two who have not written anything. */
export const stories: readonly MentorStory[] = mentors.map((mentor, i) => ({
  ...mentor,
  intro:
    [
      'I moved from Enugu to Leeds for my master’s after two years of applying. I kept every draft, every rejection and every budget, and I use them to help others start further ahead than I did. Ask me about statements, references and living costs.',
      'I work with data and still remember my first interview.',
    ][i] ?? null,
}));

const quotes = [
  'My mentor read my statement line by line and told me what the scholarship panel looks for. I rewrote it that night.',
  'I came with ten questions and left with a plan.',
  'We went through the visa steps one at a time. It stopped feeling impossible.',
  'Honest about the costs, the weather and the workload. Nobody else had told me.',
  'I practised the interview twice. The real one felt like the third time.',
  'My mentor had done the same degree I was applying for, so every answer was from experience. We compared three programmes, looked at what each one asks for, and worked out which funding I could still make this year.',
];

export const reviews: readonly Review[] = quotes.map((quote, i) => ({
  id: `review-${i}`,
  quote,
  author: ['Tola A.', 'Efua B.', 'Imran C.', 'Lindiwe D.', 'Yusuf E.', 'Chen F.'][i]!,
  mentorFirstName: ['Amaka', 'Kofi', 'Noor'][i % 3]!,
  mentorSchool: i % 3 === 2 ? null : 'Alder University',
  topic: i === 1 ? null : ['SOP and essay reviews', 'Visa steps', 'Interview practice'][i % 3]!,
}));

/** Enough to fill two rows. */
export const twelveReviews: readonly Review[] = [
  ...reviews,
  ...reviews.map((r) => ({ ...r, id: `${r.id}-b` })),
];

export const siteStats: SiteStats = {
  communityMembers: 1240,
  mentoringMinutes: 19_400,
  sessionsHeld: 467,
  menteesHelped: 132,
  averageRating: 4.7,
  ratingCount: 88,
  originCountries: 14,
  goalCountries: 9,
  mentorCountries: 12,
  mentorUniversities: 43,
};

export const schools = ['Alder University', 'Birch College', 'Cedar Institute', 'Dogwood School'];

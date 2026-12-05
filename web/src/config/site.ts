import type { ChapterId } from '../content/types';

export interface SiteConfig {
  /** One lecture for the whole CSG course. Chapter start times are optional, in seconds. */
  lecture: { youtubeUrl: string; presenter: string; chapters: Record<ChapterId, number | null> };
  developerProfile: { name: string; portfolioUrl: string };
  repositoryUrl: string;
}
// Owner-supplied values. Empty strings render honest "not available yet" states; never fill these
// with placeholder URLs, names or timestamps.
export const site: SiteConfig = {
  lecture: {
    youtubeUrl: 'https://youtu.be/Gafo7Bn32xQ',
    presenter: 'Muhammad Yudha Damanhuri',
    chapters: { understand: null, compare: null, derive: null, recognize: null },
  },
  developerProfile: { name: 'Muhammad Yudha Damanhuri', portfolioUrl: 'https://yudha-portfolio-yeurekaa.vercel.app/' },
  repositoryUrl: '',
};


import type { ChapterId } from '../content/types';

export interface SiteConfig {
  lecture: { youtubeUrl: string; presenter: string; chapters: Record<ChapterId, number | null> };
  developerProfile: { name: string; portfolioUrl: string };
  repositoryUrl: string;
}

export const site: SiteConfig = {
  lecture: {
    youtubeUrl: 'https://youtu.be/Gafo7Bn32xQ',
    presenter: 'Muhammad Yudha Damanhuri',
    chapters: { understand: 59, compare: 137, derive: 260, recognize: 498 },
  },
  developerProfile: {
    name: 'Muhammad Yudha Damanhuri',
    portfolioUrl: 'https://yudha-portfolio-yeurekaa.vercel.app/',
  },
  repositoryUrl: 'https://github.com/mydjhi07/AutomataLab',
};

export type ModuleId = 'csg' | 'ug' | 'tm' | 'cc';
export interface SiteConfig {
  lecture: { youtubeUrl: string; presenter: string; chapters: Record<ModuleId, number | null> };
  developerProfile: { name: string; portfolioUrl: string };
  repositoryUrl: string;
}
export const site: SiteConfig = {
  lecture: { youtubeUrl: '', presenter: '', chapters: { csg: null, ug: null, tm: null, cc: null } },
  developerProfile: { name: '', portfolioUrl: '' },
  repositoryUrl: '',
};
// Phase 09: validate approved YouTube hosts/IDs and https portfolio URL before rendering links.

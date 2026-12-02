import type {
  CertificationCategory,
  CertificationItem,
  ExperienceTrack,
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillDomainId,
} from '../data/portfolioData';

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterCertifications(
  certifications: CertificationItem[],
  category: CertificationCategory,
): CertificationItem[] {
  if (category === 'all') {
    return certifications;
  }
  return certifications.filter((cert) => cert.category === category);
}

export function filterSkillCategories(
  categories: SkillCategory[],
  domain: SkillDomainId,
  query = '',
): SkillCategory[] {
  const normalizedQuery = query.trim().toLowerCase();
  const domainFiltered =
    domain === 'all' ? categories : categories.filter((c) => c.id === domain);

  if (!normalizedQuery) {
    return domainFiltered;
  }

  return domainFiltered
    .map((cat) => ({
      ...cat,
      skills: cat.skills.filter((skill) =>
        skill.toLowerCase().includes(normalizedQuery),
      ),
    }))
    .filter((cat) => cat.skills.length > 0);
}

export function filterExperienceTracks(
  tracks: ExperienceTrack[],
  trackId: string,
): ExperienceTrack[] {
  if (trackId === 'all') {
    return tracks;
  }
  return tracks.filter((track) => track.id === trackId);
}

export function countTotalSkills(categories: SkillCategory[]): number {
  return categories.reduce((sum, category) => sum + category.skills.length, 0);
}

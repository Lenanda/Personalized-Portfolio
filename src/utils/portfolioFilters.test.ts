import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import {
  countTotalSkills,
  filterCertifications,
  filterExperienceTracks,
  filterProjects,
  filterSkillCategories,
} from './portfolioFilters';

test('preserves complete dataset counts from portfolio source', () => {
  assert.equal(PROJECTS.length, 8);
  assert.equal(CERTIFICATIONS.length, 12);
  assert.equal(SKILL_CATEGORIES.length, 4);
  assert.equal(EXPERIENCES.length, 3);
  assert.equal(EDUCATION.length, 2);
  assert.equal(EXPERIENCES[0].tracks?.length, 4);
  assert.equal(countTotalSkills(SKILL_CATEGORIES), 44);
});

test('filterProjects accurately filters by category', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 8);
  assert.equal(filterProjects(PROJECTS, 'enterprise').length, 2);
  assert.equal(filterProjects(PROJECTS, 'ai-ml').length, 4);
  assert.equal(filterProjects(PROJECTS, 'qa-web').length, 2);
});

test('filterCertifications accurately filters by category', () => {
  assert.equal(filterCertifications(CERTIFICATIONS, 'all').length, 12);
  assert.equal(filterCertifications(CERTIFICATIONS, 'cloud-ai').length, 4);
  assert.equal(filterCertifications(CERTIFICATIONS, 'programming-data').length, 3);
  assert.equal(filterCertifications(CERTIFICATIONS, 'achievements').length, 5);
});

test('filterSkillCategories filters by domain and search query', () => {
  assert.equal(filterSkillCategories(SKILL_CATEGORIES, 'all').length, 4);
  assert.equal(filterSkillCategories(SKILL_CATEGORIES, 'backend').length, 1);

  const dotnetSearch = filterSkillCategories(SKILL_CATEGORIES, 'all', '.net');
  assert.equal(dotnetSearch.length, 1);
  assert.equal(dotnetSearch[0].skills[0], '.NET 8 / 10 & C#');

  const emptySearch = filterSkillCategories(SKILL_CATEGORIES, 'all', 'nonexistent-tech-xyz');
  assert.equal(emptySearch.length, 0);
});

test('filterExperienceTracks filters Telkomsigma tracks cleanly', () => {
  const tracks = EXPERIENCES[0].tracks ?? [];
  assert.equal(filterExperienceTracks(tracks, 'all').length, 4);
  assert.equal(filterExperienceTracks(tracks, 'smartbunker').length, 1);
  assert.equal(filterExperienceTracks(tracks, 'smartbunker')[0].role, 'Backend Engineer');
});

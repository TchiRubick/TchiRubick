export const EXPERIENCE_START_YEAR = 2018;

export const getExperienceYears = (referenceDate: Date = new Date()): number => {
  const years = referenceDate.getUTCFullYear() - EXPERIENCE_START_YEAR;
  return years > 0 ? years : 1;
};

export const formatExperienceYears = (years: number): string =>
  `${years} year${years === 1 ? "" : "s"}`;

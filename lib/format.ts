// Serbian counts: 1 fotografija, 2-4 fotografije, 5+ (and 11-14) fotografija
export const plural = (n: number, one: string, few: string, many: string) => {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) return one;
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return few;
  return many;
};

export const photosCount = (n: number) => `${n} ${plural(n, "fotografija", "fotografije", "fotografija")}`;
export const projectsCount = (n: number) => `${n} ${plural(n, "projekat", "projekta", "projekata")}`;

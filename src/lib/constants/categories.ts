export const JOB_CATEGORIES = [
  { id: "cat-yard", slug: "yard-work", label: "Yard Work", sortOrder: 1 },
  { id: "cat-moving", slug: "moving-help", label: "Moving Help", sortOrder: 2 },
  { id: "cat-handyman", slug: "handyman", label: "Handyman", sortOrder: 3 },
  { id: "cat-cleaning", slug: "cleaning", label: "Cleaning", sortOrder: 4 },
  { id: "cat-pet", slug: "pet-care", label: "Pet Care", sortOrder: 5 },
  { id: "cat-tech", slug: "tech-help", label: "Tech Help", sortOrder: 6 },
  { id: "cat-errands", slug: "errands", label: "Errands", sortOrder: 7 },
  { id: "cat-other", slug: "other", label: "Other", sortOrder: 8 },
] as const;

export type CategorySlug = (typeof JOB_CATEGORIES)[number]["slug"];

export function categoryById(id: string) {
  return JOB_CATEGORIES.find((c) => c.id === id);
}

export function categoryBySlug(slug: string) {
  return JOB_CATEGORIES.find((c) => c.slug === slug);
}

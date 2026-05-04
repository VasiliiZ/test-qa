export const REQUEST_CATEGORIES = [
  "Bug",
  "Feature",
  "Documentation",
  "Support",
  "Other",
] as const;

export type RequestCategory = (typeof REQUEST_CATEGORIES)[number];

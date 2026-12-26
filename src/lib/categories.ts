export const CATEGORIES = [
  "Product Design",
  "Case Study",
  "Web/App Design",
  "Explorations",
  "Logo/Graphic Design",
] as const;

export type Category = (typeof CATEGORIES)[number];
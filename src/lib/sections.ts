export const SECTION_ROUTES = [
  "work",
  "capabilities",
  "about",
  "proof-of-work",
  "contact",
] as const;

export type SectionRoute = (typeof SECTION_ROUTES)[number];
export type ScrollTarget = SectionRoute | "top";

/**
 * Type guard checking whether a route slug maps to a portfolio section.
 */
export function isSectionRoute(value: string): value is SectionRoute {
  return (SECTION_ROUTES as readonly string[]).includes(value);
}

/**
 * Maps a section target to its clean path URL without a `#` hash fragment.
 */
export function sectionPath(target: ScrollTarget): string {
  return target === "top" ? "/" : `/${target}`;
}

import { notFound } from "next/navigation";
import { PortfolioPage } from "@/components/PortfolioPage";
import { isSectionRoute, SECTION_ROUTES } from "@/lib/sections";

export const dynamicParams = false;

export function generateStaticParams() {
  return SECTION_ROUTES.map((section) => ({ section }));
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!isSectionRoute(section)) {
    notFound();
  }

  return <PortfolioPage initialSection={section} />;
}

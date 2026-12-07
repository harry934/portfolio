import { useCallback, useEffect, useState } from "react";
import MeniscusTabBar from "@/components/ui/meniscus-liquid-tab-bar";
import {
  PORTFOLIO_NAV_ITEMS,
  PORTFOLIO_SECTION_IDS,
  indexForSection,
  scrollToSection,
  sectionIdFromScroll,
  type PortfolioSectionId,
} from "./portfolio-nav-items";

export function PortfolioMeniscusDock() {
  const [index, setIndex] = useState(() => indexForSection(sectionIdFromScroll()));

  const syncFromScroll = useCallback(() => {
    setIndex(indexForSection(sectionIdFromScroll()));
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", syncFromScroll, { passive: true });
    syncFromScroll();
    return () => window.removeEventListener("scroll", syncFromScroll);
  }, [syncFromScroll]);

  const onChange = (next: number) => {
    const id = PORTFOLIO_SECTION_IDS[next] ?? "hero";
    setIndex(next);
    scrollToSection(id);
  };

  return (
    <MeniscusTabBar
      items={PORTFOLIO_NAV_ITEMS}
      value={index}
      onChange={onChange}
      theme="dark"
      stiffness={140}
      liquid={0.95}
      height={78}
      ariaLabel="Primary"
      className="dock-mobile-meniscus"
    />
  );
}
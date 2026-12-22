"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { sectionPath, type ScrollTarget } from "@/lib/sections";

interface SectionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  sectionId: ScrollTarget;
}

interface ScrollOptions {
  updateHistory?: boolean;
  replace?: boolean;
  behavior?: ScrollBehavior;
}

/**
 * Smoothly scrolls to a portfolio section and optionally updates the URL to a clean path (`/work`, `/capabilities`, etc.).
 */
export function scrollToSection(
  sectionId: ScrollTarget,
  { updateHistory = false, replace = false, behavior = "smooth" }: ScrollOptions = {}
): void {
  const targetPath = sectionPath(sectionId);
  if (
    updateHistory &&
    (window.location.pathname !== targetPath || window.location.hash)
  ) {
    const nextUrl = `${targetPath}${window.location.search}`;
    if (replace) {
      window.history.replaceState({ sectionId }, "", nextUrl);
    } else {
      window.history.pushState({ sectionId }, "", nextUrl);
    }
  }

  if (sectionId === "top") {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior, block: "start" });
  }
}

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

/**
 * Section link rendering clean `/section` URLs with smooth in-page scrolling and URL updates.
 */
export function SectionLink({
  sectionId,
  onClick,
  href,
  children,
  ...props
}: SectionLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (isPlainLeftClick(event)) {
      event.preventDefault();
      // Wait one frame so state updates (like closing the mobile menu) settle layout before scrolling.
      window.requestAnimationFrame(() => {
        scrollToSection(sectionId, { updateHistory: true });
      });
    }
  };

  return (
    <a href={href ?? sectionPath(sectionId)} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

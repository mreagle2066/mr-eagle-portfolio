"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

interface SectionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  sectionId: string;
}

/**
 * Smoothly scrolls to a page section while keeping the browser URL free of `#` hash fragments.
 */
export function scrollToSection(sectionId: string): void {
  const cleanUrl = `${window.location.pathname}${window.location.search}`;
  if (window.location.hash) {
    window.history.replaceState(null, "", cleanUrl);
  }

  if (sectionId === "top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * In-page navigation anchor that scrolls without mutating the address bar hash.
 */
export function SectionLink({
  sectionId,
  onClick,
  href,
  children,
  ...props
}: SectionLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToSection(sectionId);
    onClick?.(event);
  };

  return (
    <a href={href ?? `#${sectionId}`} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

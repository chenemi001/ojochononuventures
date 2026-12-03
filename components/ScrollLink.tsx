"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

type ScrollLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: `#${string}`;
  children: ReactNode;
};

/**
 * In-page anchor that always smooth-scrolls to its target section,
 * even if the URL hash is already set (where next/link would do nothing).
 */
export default function ScrollLink({ href, onClick, children, ...rest }: ScrollLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const target = document.getElementById(href.slice(1));
    if (!target) return; // fall back to native anchor behaviour
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLUListElement>(null);

  // Al navegar sin recargar, el popover del celular no se cierra solo.
  const close = () => {
    if (menu.current?.matches(":popover-open")) menu.current.hidePopover();
  };

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="logo" onClick={close}>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG: no hay nada que optimizar */}
          <img src="/logo.svg" alt={`${site.name}, inicio`} width={150} height={60} />
        </Link>
        <nav aria-label="Principal">
          <button type="button" className="menu-button" popoverTarget="menu" aria-controls="menu">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M3 7c3-3 6 3 9 0s6 3 9 0M3 16c3-3 6 3 9 0s6 3 9 0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
            Menú
          </button>
          <ul id="menu" className="menu" popover="auto" ref={menu}>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={close}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { navLinks } from "@/data/navigation";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        className="navbar"
      >
        <div className="navbar__inner">
          <Link href="/" className="navbar__logo">
            Rouse
          </Link>
          <div className="navbar__links">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`navbar__link${pathname === link.href ? " navbar__link--active" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link href="/contact" className="navbar__cta">
            <svg className="navbar__cta-icon" viewBox="0 0 16 16" fill="none">
              <path d="M10 6.667L13.333 10 10 13.333" stroke="currentColor" strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2.667 2.667v4.666a4 4 0 004 4h6.666" stroke="currentColor" strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Napisz do nas
          </Link>
          <button
            className="navbar__hamburger"
            aria-label="Menu"
            onClick={() => setMenuOpen(true)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

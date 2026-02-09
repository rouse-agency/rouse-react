"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface MobileMenuProps {
  onClose: () => void;
}

export default function MobileMenu({ onClose }: MobileMenuProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <motion.div
      className="navbar__mobile-menu active"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <button className="navbar__mobile-close" onClick={onClose}>
        &times;
      </button>
      <Link href="/" onClick={onClose}>Główna</Link>
      <Link href="/about" onClick={onClose}>O nas</Link>
      <Link href="/work" onClick={onClose}>Projekty</Link>
      <Link href="/contact" onClick={onClose}>Kontakt</Link>
    </motion.div>
  );
}

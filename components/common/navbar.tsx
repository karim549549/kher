"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Logo from "./logo";
import { Button } from "./button";
import { NAV_LINKS } from "@/src/common/constants/site";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY > 20;
      setIsScrolled((prev) => (prev !== scrollPos ? scrollPos : prev));
    };

    // Add passive listener for better performance
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#171717]/80 backdrop-blur-xl border-b border-white/[0.05]"
          : "bg-transparent border-b border-transparent"
      }`}
      dir="rtl"
    >
      <nav className="max-w-7xl mx-auto w-full px-6 py-4 flex items-center justify-between">
        <Logo />

        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-400 hover:text-brand font-medium transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Button variant="primary" size="md">
            ابدأ الآن
          </Button>
        </div>
      </nav>
    </header>
  );
}

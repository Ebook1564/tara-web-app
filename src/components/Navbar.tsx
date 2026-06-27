"use client";

import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  {
    label: "Services",
    href: "#services",
    dropdown: [
      "App Development",
      "Web Development",
      "Game Development",
      "ASO",
      "Lead Generation",
      "Email Marketing",
    ],
  },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const LOGO_URL =
  "https://static.wixstatic.com/media/3c5828_4060e86d9e7a4ccba4bdf84bc81b9c91~mv2.png/v1/fill/w_65,h_64,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/company%20logo%20TRANSPARENT1.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed z-50 transition-all duration-500 ${
        scrolled
          ? "top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4"
          : "top-0 left-0 right-0"
      }`}
    >
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "rounded-2xl bg-background/80 shadow-[0_8px_40px_rgba(0,0,0,0.35)] border border-border/40"
            : "rounded-none bg-transparent border-transparent"
        }`}
        style={{
          backdropFilter: scrolled ? "blur(28px) saturate(1.5)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(28px) saturate(1.5)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <a href="#home" className="flex items-center gap-3 group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-secondary-light/20 to-secondary/5 flex items-center justify-center overflow-hidden ring-1 ring-secondary-light/20 group-hover:ring-secondary-light/40 transition-all p-1">
                <img
                  src={LOGO_URL}
                  alt="Tara Applications"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-base sm:text-lg font-bold tracking-tight">
                <span className="logo-text">TARA</span>{" "}
                <span className="logo-sub font-normal tracking-wider text-xs sm:text-sm">
                  APPLICATIONS
                </span>
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.dropdown && setDropdownOpen(link.label)}
                  onMouseLeave={() => link.dropdown && setDropdownOpen(null)}
                >
                  <a
                    href={link.href}
                    className="px-4 py-2 text-sm text-foreground-secondary hover:text-secondary-light transition-colors rounded-lg hover:bg-secondary-light/[0.08] flex items-center gap-1"
                  >
                    {link.label}
                    {link.dropdown && (
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${
                          dropdownOpen === link.label ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </a>
                  {link.dropdown && dropdownOpen === link.label && (
                    <div className="absolute top-full left-0 mt-2 w-56 glass rounded-xl p-2 shadow-2xl shadow-black/60 border border-border/60">
                      {link.dropdown.map((item) => (
                        <a
                          key={item}
                          href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                          className="block px-3 py-2.5 text-sm text-foreground-secondary hover:text-secondary-light hover:bg-secondary-light/[0.08] rounded-lg transition-colors"
                        >
                          {item}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <a
                href="#contact"
                className="ml-4 px-6 py-2.5 bg-secondary-light hover:bg-secondary text-background font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-secondary-light/30 text-sm"
              >
                Get Started
              </a>
            </div>

            <button
              className="lg:hidden p-2 text-foreground-secondary hover:text-secondary-light transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-border/30"
            >
              <div className="px-4 py-6 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-foreground-secondary hover:text-secondary-light hover:bg-secondary-light/[0.08] rounded-xl transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 bg-secondary-light hover:bg-secondary text-background font-semibold rounded-xl text-center transition-colors mt-4"
                >
                  Get Started
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

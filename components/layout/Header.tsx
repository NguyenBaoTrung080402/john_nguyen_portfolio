"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Cpu } from "lucide-react";
import { NAV_ITEMS } from "@/utils/constants/portfolio";

const Header: IHeaderComponent<IHeaderProps> = (props) => {
  const { className } = props;

  const [state, setState] = useState<IHeaderState>({
    isScrolled: false,
    isMobileMenuOpen: false,
    activeNav: "Overview",
    hoveredNav: null,
  });

  const { isScrolled, isMobileMenuOpen, hoveredNav } = state;

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY >= 50;
      setState((prev) =>
        prev.isScrolled === scrolled ? prev : { ...prev, isScrolled: scrolled }
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setState((prev) => ({
      ...prev,
      isMobileMenuOpen: !prev.isMobileMenuOpen,
    }));
  };

  const closeMobileMenu = () => {
    setState((prev) => ({
      ...prev,
      isMobileMenuOpen: false,
    }));
  };

  const handleMouseEnter = (label: string) => {
    setState((prev) => ({
      ...prev,
      hoveredNav: label,
    }));
  };

  const handleMouseLeave = () => {
    setState((prev) => ({
      ...prev,
      hoveredNav: null,
    }));
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? "border-b border-white/8 bg-[rgba(3,7,18,0.78)] py-3 shadow-[0_24px_80px_-48px_rgba(2,6,23,0.95)] backdrop-blur-2xl"
            : "bg-transparent py-5"
        } ${className ?? ""}`}
      >
        <div className="flex items-center justify-between w-full px-6 lg:px-12 max-w-7xl mx-auto">
          {/* Logo / Brand */}
          <a
            href="#hero"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 group transition-opacity"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00F0FF]/40 bg-[#00F0FF]/10 text-[#00F0FF] group-hover:border-[#00F0FF] group-hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all">
              <Cpu className="h-5 w-5" />
            </div>
            <div className="flex flex-col font-mono">
              <span className="text-sm font-extrabold tracking-wider text-white group-hover:text-[#00F0FF] transition-colors">
                NGUYỄN BẢO TRUNG
              </span>
              <span className="text-[10px] text-white/40 tracking-widest uppercase">
                FULL-STACK DEVELOPER
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex font-mono">
            {NAV_ITEMS.map((item) => {
              const isHovered = hoveredNav === item.label;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                  className="relative py-1 text-xs font-semibold uppercase tracking-wider text-white/70 hover:text-white transition-colors"
                >
                  {item.label}
                  <motion.span
                    className="absolute bottom-0 left-0 h-[2px] bg-[#00F0FF]"
                    initial={{ width: "0%" }}
                    animate={{
                      width: isHovered ? "100%" : "0%",
                    }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                  />
                </a>
              );
            })}
          </nav>

          {/* Action Area: Desktop Contact CTA & Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden lg:flex items-center gap-2 rounded-lg border border-[#00F0FF]/40 bg-[#00F0FF]/10 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#030712] transition-all duration-300 shadow-[0_0_15px_rgba(0,240,255,0.15)]"
            >
              <span>CONTACT ME</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white lg:hidden hover:border-[#00F0FF]/40 focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-white" />
              ) : (
                <Menu className="h-6 w-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[130] flex flex-col bg-[#030712]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-3 font-mono">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00F0FF]/40 bg-[#00F0FF]/10 text-[#00F0FF]">
                  <Cpu className="h-4 w-4" />
                </div>
                <span className="text-sm font-bold text-white">TRUNG.DEV</span>
              </div>

              <button
                type="button"
                onClick={closeMobileMenu}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between px-8 py-8 overflow-y-auto font-mono">
              <ul className="flex flex-col space-y-6">
                {NAV_ITEMS.map((item, index) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <a
                      href={item.href}
                      onClick={closeMobileMenu}
                      className="text-xl font-bold uppercase tracking-wider text-white/80 hover:text-[#00F0FF] transition-colors"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="pt-6 border-t border-white/10 space-y-4">
                <a
                  href="#contact"
                  onClick={closeMobileMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#00F0FF] py-3 text-xs font-bold uppercase tracking-wider text-[#030712]"
                >
                  <span>INITIATE CONTACT</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export { Header };

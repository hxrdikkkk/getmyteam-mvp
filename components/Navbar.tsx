"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, User } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Need Players", href: "/need-players" },
    { name: "Find Players", href: "/find-players" },
    { name: "Book Turf", href: "/book-turf" },
    { name: "For Turf Owners", href: "/turf-owners" },
  ];

  const userLinks = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Profile", href: "/profile" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 border-b border-white/10 py-4 backdrop-blur-md"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2 text-2xl font-black tracking-tighter text-white">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-neon"></span>
            </span>
            GETMY<span className="text-neon transition-colors duration-300 group-hover:text-white">TEAM</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors relative py-1 ${
                    isActive ? "text-neon" : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-neon rounded-full" />
                  )}
                </Link>
              );
            })}
            
            {/* Custom visual separator */}
            <span className="h-4 w-[1px] bg-white/10 mx-1" />

            {userLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors relative py-1 ${
                    isActive ? "text-neon" : "text-white/50 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/dashboard"
              className="text-sm font-semibold text-white hover:text-neon transition-colors flex items-center gap-1.5"
            >
              <User className="h-4 w-4" />
              Login
            </Link>
            <Link
              href="/dashboard"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-neon px-6 py-2.5 text-sm font-bold text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,255,136,0.4)]"
            >
              Dashboard
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-white/80 hover:text-white focus:outline-none md:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-x-0 top-[73px] bottom-0 z-40 bg-black/95 backdrop-blur-lg px-6 py-8 flex flex-col gap-5 md:hidden animate-fade-in overflow-y-auto">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-2xl font-bold transition-colors ${
                  isActive ? "text-neon" : "text-white hover:text-neon"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          
          <hr className="border-white/10 my-2" />

          {userLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-xl font-bold transition-colors ${
                  isActive ? "text-neon" : "text-white/60 hover:text-neon"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          <hr className="border-white/10 my-2" />

          <div className="flex flex-col gap-4">
            <Link
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full border border-white/20 py-3 text-center font-bold text-white hover:bg-white/5 transition-colors"
            >
              <User className="h-4 w-4" />
              Login
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-neon py-3 text-center font-bold text-black hover:bg-neon/90 transition-colors shadow-[0_0_15px_rgba(0,255,136,0.3)]"
            >
              Enter Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}


"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Logo from "./Logo";
import Button from "../ui/Button";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Developers", href: "#developers" },
  { label: "Landowners", href: "#landowners" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function MarketingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-18">
        <Logo dark={!scrolled} />
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleAnchor(e, link.href)}
              className={cn(
                "text-sm font-medium transition-colors hover:text-maroon",
                scrolled ? "text-gray-700" : "text-white/90"
              )}
            >
              {link.label}
            </a>
          ))}
          <Link href="/login">
            <Button variant="ghost" size="sm" className={cn(!scrolled && "text-white hover:bg-white/10")}>
              Log In
            </Button>
          </Link>
          <Link href="/get-started">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
        <button className="md:hidden cursor-pointer" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className={scrolled ? "text-navy" : "text-white"} /> : <Menu className={scrolled ? "text-navy" : "text-white"} />}
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-6 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={(e) => handleAnchor(e, link.href)} className="text-sm text-gray-700 py-2">
                {link.label}
              </a>
            ))}
            <Link href="/login"><Button variant="ghost" size="sm" className="w-full justify-start">Log In</Button></Link>
            <Link href="/get-started"><Button size="sm" className="w-full">Get Started</Button></Link>
          </div>
        </div>
      )}
    </nav>
  );
}

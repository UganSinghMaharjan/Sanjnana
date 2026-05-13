// src/app/components/Navbar.tsx

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";

const navLinks = [
  { label: "About Us", href: "/about" },
  { label: "Knowledge Services", href: "/knowledge-services" },
  { label: "Projects", href: "/projects" },
  // { label: "Publications", href: "/#publications" },
  // { label: "Knowledge Bank", href: "/#knowledge-bank" },
  // { label: "Miscellaneous", href: "/#miscellaneous" },
  // { label: "Gallery", href: "/#gallery" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-zinc-200 dark:border-zinc-800 w-full">
      <div className="max-w-[1280px] mx-auto px-8 flex justify-between items-center w-full h-17">
        {/* Brand Logo */}
        <div className="flex items-center">
          <Link
            href="/"
            className="text-xl font-bold  font-black  tracking-tighter"
          >
            SañJñāNā
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center font-['Inter'] antialiased tracking-tight text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-zinc-600 dark:text-zinc-900 hover:text-blue-700 dark:hover:text-blue-400 transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-6">
          {/* Search */}
          <button className="text-zinc-800 dark:text-zinc-500 hover:text-blue-700 dark:hover:text-blue-500 transition-all duration-300 active:opacity-80 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
              />
            </svg>
          </button>

          {/* Contact CTA */}
          <a
            href="https://wa.me/9864006883"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center px-6 py-3 bg-[#0056B3] text-white font-['Inter'] font-bold uppercase tracking-widest text-[11px] rounded-none hover:bg-blue-800 transition-colors active:opacity-80"
          >
            Contact Us
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-zinc-800 dark:text-zinc-300"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 px-8 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-zinc-600 dark:text-zinc-400 hover:text-blue-700 dark:hover:text-blue-400 transition-colors duration-300 text-sm font-medium font-['Inter'] tracking-tight"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/9864006883"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center px-6 py-3 bg-[#0056B3] text-white font-['Inter'] font-bold uppercase tracking-widest text-[11px] rounded-none hover:bg-blue-800 transition-colors"
          >
            Contact Us
          </a>
        </div>
      )}
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/9864006883"
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-5 left-5 bg-[#25D366] text-white p-3 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center z-50 hover:scale-110 active:scale-95 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="Contact us on WhatsApp"
      >
        <FaWhatsapp className="text-2xl" />
      </a>
    </header>
  );
}

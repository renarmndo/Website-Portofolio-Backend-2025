// components/Navbar.tsx

"use client";

import { Menu, User, FolderGit, Mail, CardSim } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isNavbarVisible, setIsNavbarVisible] = useState(false); // State untuk animasi fade-in

  useEffect(() => {
    // Tampilkan Navbar setelah 100ms
    const timer = setTimeout(() => {
      setIsNavbarVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  interface Navlink {
    name: string;
    href: string;
    icon: React.ElementType;
  }
  const navLinks: Navlink[] = [
    {
      name: "Home",
      href: "#home", // Ubah ke anchor link
      icon: Menu,
    },
    {
      name: "About Me",
      href: "#about", // Ubah ke anchor link
      icon: User,
    },
    {
      name: "Service",
      href: "#skills", // Ubah ke anchor link
      icon: CardSim,
    },
    {
      name: "Projects",
      href: "#projects", // Ubah ke anchor link
      icon: FolderGit,
    },
    {
      name: "Contack Us",
      href: "#contact", // Ubah ke anchor link
      icon: Mail,
    },
  ];

  return (
    <nav
      className={`
        // Latar belakang hitam 90% opacity (semi-transparan)
        bg-black/90 fixed border-b border-gray-900 w-full z-50 shadow-xl backdrop-blur-sm 
        transition-transform duration-1000 ease-in-out 
        ${
          isNavbarVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-full"
        } 
      `}
    >
      <div className="text-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="shrink-0">
            {/* LOGO */}
            <Link
              href={"/"}
              className="text-xl font-bold text-[#A7A7A7] hover:text-white transition duration-300"
            >
              PORTOFOLIO WEBSITE
            </Link>
          </div>

          {/* Menu Desktop */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-[#A7A7A7] hover:bg-gray-800 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            <button className="bg-[#A7A7A7] text-gray-900 py-2 px-4 rounded-full text-sm font-medium hover:bg-white transition duration-300 shadow-md">
              Get in touch
            </button>
          </div>

          {/* Tombol Mobile */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-[#A7A7A7] hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition duration-300"
              aria-expanded={isOpen ? "true" : "false"}
            >
              {/* Ikon Menu */}
              {isOpen ? (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* MOBILE MENU */}
          <div
            className={`md:hidden absolute top-full left-0 w-full bg-black transition-all duration-300 ease-in-out ${
              isOpen ? "max-h-screen" : "max-h-0 overflow-hidden"
            }`}
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-[#A7A7A7] hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition duration-300"
                >
                  <link.icon className="inline w-5 h-5 mr-3 align-middle" />
                  {link.name}
                </Link>
              ))}
              <button
                onClick={() => setIsOpen(false)}
                className="w-full text-left bg-[#A7A7A7] text-gray-900 py-2 px-3 mt-2 rounded-md text-base font-medium hover:bg-white transition duration-300"
              >
                Get in touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

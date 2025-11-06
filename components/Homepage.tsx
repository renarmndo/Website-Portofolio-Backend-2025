"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Github, Linkedin } from "lucide-react";

const SoftAnimatedHero: React.FC = () => {
  const [isNameVisible, setIsNameVisible] = useState(false);
  const [isTitleVisible, setIsTitleVisible] = useState(false);
  const [areButtonsVisible, setAreButtonsVisible] = useState(false);

  useEffect(() => {
    // Animasi Nama (mulai 200ms)
    const nameTimer = setTimeout(() => {
      setIsNameVisible(true);
    }, 200);

    // Animasi Jabatan (mulai 1200ms)
    const titleTimer = setTimeout(() => {
      setIsTitleVisible(true);
    }, 1200);

    // Animasi Tombol (mulai setelah jabatan muncul + jeda sedikit)
    const buttonsTimer = setTimeout(() => {
      setAreButtonsVisible(true);
    }, 2200);

    // Cleanup function
    return () => {
      clearTimeout(nameTimer);
      clearTimeout(titleTimer);
      clearTimeout(buttonsTimer);
    };
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen w-full text-gray-100 flex items-center justify-center p-4 sm:p-8 lg:p-12"
    >
      <div className="max-w-7xl mx-auto text-center z-10 pt-16">
        {/* Nama - Animasi Fade-In Soft */}
        <h1
          className={`
            text-5xl sm:text-6xl md:text-7xl lg:text-8xl 
            font-extrabold leading-tight tracking-tight mb-4
            transition-transform duration-1000 ease-in-out 
            ${
              isNameVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }
            text-gray-100 
          `}
        >
          RENDANI A H HUTAGAOL
        </h1>

        {/* Jabatan - Animasi Fade-In Soft (dengan delay) */}
        <p
          className={`
            text-xl sm:text-2xl md:text-3xl font-light mt-2 
           transition-transform duration-1000 ease-in-out 
            ${
              isTitleVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }
            text-[#A7A7A7] /* Warna aksen abu-abu */
          `}
        >
          Backend Developer Node Js Express Js
        </p>

        {/* Tombol - Animasi Fade-In Soft (dengan delay) */}
        <div
          className={`
            flex flex-col sm:flex-row justify-center items-center gap-4 mt-8 
            transition-transform duration-1000 ease-in-out 
            ${
              areButtonsVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }
          `}
        >
          {/* Tombol GitHub (Tautan Utama) */}
          <Link
            href="https://github.com/renarmndo" // Ganti dengan URL GitHub Anda
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-linear-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:-translate-y-1 flex items-center justify-center">
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </button>
          </Link>

          {/* Tombol LinkedIn (Tautan Sekunder) */}
          <Link
            href="https://www.linkedin.com/in/rendani-a-h-hutagaol-a9686723b/" // Ganti dengan URL LinkedIn Anda
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-transparent border border-[#A7A7A7] text-[#A7A7A7] font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:-translate-y-1 hover:bg-[#A7A7A7] hover:text-gray-900 flex items-center justify-center">
              <Linkedin className="w-5 h-5 mr-2" />
              LinkedIn
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SoftAnimatedHero;

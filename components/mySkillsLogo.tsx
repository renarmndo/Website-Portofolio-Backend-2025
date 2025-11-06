// components/AutoScrollSkills.tsx

"use client";

// Import logo spesifik dari react-icons/si (Simple Icons)
import {
  SiExpress,
  SiNodedotjs,
  SiTypescript,
  SiJavascript,
  SiMysql,
  SiPostgresql,
  SiPhp,
  SiGo,
  SiDocker,
  SiGithub,
  SiTailwindcss,
  SiNextdotjs,
  SiSvelte,
} from "react-icons/si";

import { useMemo } from "react";

// Data Keahlian: Logo, Warna Default (Abu-abu), dan Warna Asli (Saat Hover)
const skillData = [
  // WARNA ASLI TERDEFINISI DI SINI
  { name: "Node.js", Icon: SiNodedotjs, colorClass: "text-green-500" },
  {
    name: "Express.js",
    Icon: SiExpress,
    colorClass: "text-gray-100",
    customColor: "text-gray-100",
  },
  { name: "TypeScript", Icon: SiTypescript, colorClass: "text-blue-600" },
  { name: "JavaScript", Icon: SiJavascript, colorClass: "text-yellow-400" },
  { name: "PostgreSQL", Icon: SiPostgresql, colorClass: "text-blue-700" },
  { name: "MySQL", Icon: SiMysql, colorClass: "text-orange-500" },
  { name: "Go (Golang)", Icon: SiGo, colorClass: "text-cyan-400" },
  { name: "PHP", Icon: SiPhp, colorClass: "text-blue-600" },
  {
    name: "Next.js",
    Icon: SiNextdotjs,
    colorClass: "text-gray-100",
    customColor: "text-gray-100",
  },
  { name: "Svelte", Icon: SiSvelte, colorClass: "text-orange-500" },
  { name: "Docker", Icon: SiDocker, colorClass: "text-blue-500" },
  {
    name: "GitHub",
    Icon: SiGithub,
    colorClass: "text-gray-100",
    customColor: "text-gray-100",
  },
  { name: "Tailwind CSS", Icon: SiTailwindcss, colorClass: "text-cyan-500" },
];

const AutoScrollSkills: React.FC = () => {
  const duplicatedSkills = useMemo(() => [...skillData, ...skillData], []);

  // Total item unik adalah 13.
  // Untuk mobile (default): kita ingin 5 slot terlihat, jadi w-1/5
  // Untuk desktop (lg): kita ingin 8 slot terlihat, jadi w-1/8

  return (
    <section
      id="tech-stack"
      className="py-12 bg-black text-white scroll-mt-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto text-center mb-10 px-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold">
          Tech <span className="text-[#A7A7A7]">Stack</span>
        </h2>
      </div>

      <div className="relative w-full overflow-hidden whitespace-nowrap">
        {/* --- Strip Konten yang Bergerak --- */}
        <div className="skill-scroll-strip flex w-[200%] items-center">
          {duplicatedSkills.map((skill, index) => (
            <div
              key={index}
              className="
                group inline-flex flex-col items-center justify-center 
                
                // PERBAIKAN: Gunakan lebar relatif yang lebih besar di mobile (w-1/5 = 5 slot terlihat)
                w-1/5 sm:w-1/6 lg:w-[calc(100%/26)] p-4 cursor-pointer 
                
                transition duration-300 transform hover:scale-110
              "
              title={skill.name}
            >
              {/* Ikon/Logo: Implementasi Transisi Warna */}
              <skill.Icon
                className={`
                  w-10 h-10 lg:w-16 lg:h-16 
                  transition-colors duration-500 
                  
                  // Warna Default: Abu-abu (WAJIB ADA)
                  text-gray-400 
                  
                  // Warna Hover: Menggunakan warna yang didefinisikan dalam data
                  group-hover:${skill.customColor || skill.colorClass} 
                `}
              />

              {/* Nama Skill: Muncul saat di-hover */}
              <span
                className="
                mt-2 text-sm font-medium 
                text-transparent transition-colors duration-500 
                group-hover:text-white
                opacity-0 group-hover:opacity-100
                absolute bottom-[-15px]
                "
              >
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AutoScrollSkills;

// components/MyProjects.tsx
"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

// Data Proyek Anda (Ganti dengan data asli Anda)
const projects = [
  {
    title: "Automation & Chat Bot System",
    description:
      "API design and implementation for a scalable Website platform using Node.js, TypeScript, and PostgreSQL.",
    tags: "Node.js, TypeScript, PostgreSQL",
    imageSrc: "/assets/p1.png", // Ganti dengan path gambar Anda
    link: "#",
  },
  {
    title: "Website PPDB",
    description:
      "Developed a robust authentication service and media handling system for a modern branding agency.",
    tags: "Express.js, React Js, MySQL",
    imageSrc: "/assets/p2.png",
    link: "#",
  },
  {
    title: "Sistem Komplain Customer - PT Transkom",
    description:
      "Built a custom headless CMS backend for managing editorial content, deployed on Docker.",
    tags: "Express Js,React Js, MySQL, Typescript",
    imageSrc: "/assets/p3.png",
    link: "#",
  },
];

const MyProjects: React.FC = () => {
  return (
    <section
      id="projects"
      className="pt-16 w-full min-h-screen bg-black text-white px-4 sm:px-8 lg:px-12 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* --- Header --- */}
        <div className="mb-12">
          <h2 className="text-sm uppercase tracking-widest text-[#A7A7A7] font-semibold">
            SELECTED &copy; WORK
          </h2>
          <p className="mt-2 text-gray-400">
            I have the opportunity to help individuals bring their creative
            visions to life, turning ideas into tangible products that can make
            a difference.
          </p>
        </div>

        {/* --- Horizontal Scroll Container --- */}
        <div
          className="
            flex overflow-x-scroll pb-10 space-x-8 
            scrollbar-hide snap-x snap-mandatory 
            md:grid md:grid-cols-2 md:overflow-x-hidden md:gap-8 
            lg:grid-cols-2
          "
        >
          {projects.map((project, index) => (
            <Link
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="
                snap-center shrink-0 w-4/5 sm:w-2/3 md:w-full 
                rounded-xl overflow-hidden shadow-2xl 
                relative group cursor-pointer 
                transition duration-500
              "
              style={{ height: "400px" }} // Tinggi kartu tetap
            >
              {/* Gambar Proyek */}
              <Image
                src={project.imageSrc}
                alt={project.title}
                width={700}
                height={700}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
              />

              {/* OVERLAY Keterangan (Muncul dari Bawah) */}
              <div
                className="
                  absolute bottom-0 left-0 w-full 
                  bg-gradient-to-t from-black via-black/80 to-transparent 
                  px-6 py-6 
                  transition-all duration-500 ease-in-out 
                  
                  // Efek Hover: Bergeser ke atas sampai setengah
                  transform translate-y-2/3 group-hover:translate-y-0
                  
                  // Keterangan Default (Teks Judul di Bawah)
                  h-full flex flex-col justify-end 
                "
              >
                <div className="transition duration-500 group-hover:opacity-100 opacity-0 md:opacity-100">
                  {/* Konten yang hanya terlihat saat di hover */}
                  <p className="text-sm text-purple-400 font-medium">
                    {project.tags}
                  </p>
                  <p className="text-gray-300 mb-2 text-sm">
                    {project.description}
                  </p>
                </div>

                {/* Judul Proyek (Selalu terlihat di bagian bawah) */}
                <h3 className="text-2xl font-bold mt-2">{project.title}</h3>
                <span className="text-[#A7A7A7] flex items-center mt-1 text-sm">
                  View Case Study <ArrowRight className="w-4 h-4 ml-2" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyProjects;

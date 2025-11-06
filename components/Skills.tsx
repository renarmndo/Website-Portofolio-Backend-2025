// components/MySkills.tsx

import { Code, Database, Server, Zap, Shield, GitBranch } from "lucide-react";

// Data Keahlian Backend Anda
const backendSkills = [
  {
    icon: Server,
    title: "Node.js & Express.js",
    description:
      "Developing high-performance, scalable RESTful APIs and microservices using the Node.js runtime and the Express.js framework for robust backend infrastructure.",
    isFeatured: true, // Kartu unggulan tetap ada, tetapi hover-nya seragam
  },
  {
    icon: Code,
    title: "TypeScript Implementation",
    description:
      "Utilizing TypeScript to build maintainable and reliable codebases by introducing static typing, catching errors early, and improving development experience.",
    isFeatured: false,
  },
  {
    icon: Database,
    title: "Relational Database (PostgreSQL/MySQL)",
    description:
      "Designing, optimizing, and managing complex relational database schemas. Proficient in advanced SQL, indexing, and query performance tuning.",
    isFeatured: false,
  },
  {
    icon: Zap,
    title: "Automation & Workflow (N8N)",
    description:
      "Strong interest and proficiency in leveraging tools like N8N for building automated workflows, integrating various APIs, and streamlining business processes.",
    isFeatured: false,
  },
  {
    icon: Shield,
    title: "Security & Authentication",
    description:
      "Implementing secure authentication and authorization mechanisms, including JWT, OAuth 2.0, and best practices for protecting API endpoints against common web vulnerabilities.",
    isFeatured: true, // Kartu unggulan tetap ada, tetapi hover-nya seragam
  },
  {
    icon: GitBranch,
    title: "Version Control & Deployment",
    description:
      "Experienced in Git workflows (GitFlow, branching), GitHub management, and containerization using Docker for seamless development and deployment cycles.",
    isFeatured: false,
  },
];

const MySkills: React.FC = () => {
  return (
    <section
      id="skills"
      // Tambahkan bg-black solid di sini. Hilangkan 'min-h-screen' jika tidak diperlukan.
      className="bg-black pt-16 w-full min-h-screen text-white px-4 sm:px-8 lg:px-12 scroll-mt-16 p-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
            MY <span className="text-[#A7A7A7]">SERVICE/SKILLS</span>
          </h2>

          <p className="text-xl text-gray-400">
            Showcasing expertise in building reliable and scalable backend
            applications that power modern web solutions.
          </p>
        </div>

        {/* --- Grid Kartu Keahlian (Responsive 3x2) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {backendSkills.map((skill, index) => (
            <div
              key={index}
              className={`
                p-8 rounded-xl shadow-2xl transition duration-500 transform hover:scale-[1.02] 
                h-full flex flex-col justify-start group 
                
                ${
                  skill.isFeatured
                    ? "bg-gray-900 border border-purple-500" // Kartu Unggulan (Border Ungu)
                    : "bg-gray-800/70 border border-gray-700" // Kartu Biasa
                }
                
                hover:bg-gray-100 hover:text-gray-900 
                hover:shadow-lg
              `}
            >
              <div className="mb-4">
                <skill.icon
                  className={`w-8 h-8 transition duration-500 ${
                    skill.isFeatured
                      ? "text-purple-400 group-hover:text-purple-700" // Ikon ungu, tetap ungu saat hover
                      : "text-[#A7A7A7] group-hover:text-gray-900" // Ikon abu-abu, jadi hitam saat hover
                  }`}
                />
              </div>

              {/* Judul: Tetap hitam saat hover */}
              <h3 className="text-xl font-bold mb-3 transition duration-500 group-hover:text-gray-900">
                {skill.title}
              </h3>

              {/* Deskripsi: Berubah menjadi abu-abu gelap saat hover */}
              <p className="text-gray-400 text-sm leading-relaxed grow transition duration-500 group-hover:text-gray-700">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MySkills;

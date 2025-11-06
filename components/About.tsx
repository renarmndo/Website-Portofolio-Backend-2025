// components/AboutMe.tsx

import { Users, Mail, MapPin, Briefcase } from "lucide-react"; // Import ikon yang diperlukan

const AboutMe: React.FC = () => {
  return (
    <section
      id="about"
      className="pt-16 w-full min-h-screen bg-gray-100 text-gray-900 px-4 sm:px-8 lg:px-12 scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto">
        {/* --- Section Title --- */}
        <h2 className="text-4xl sm:text-5xl font-extrabold text-center mb-12 text-gray-900">
          About <span className="text-purple-600">Me</span>{" "}
          {/* Gunakan warna aksen ungu/biru yang kontras di latar terang */}
        </h2>

        {/* --- Main Content (Single Column Focus) --- */}
        <div className="space-y-10">
          {/* Introduction Paragraphs */}
          <div className="space-y-6 text-center md:text-left">
            <p className="text-xl text-gray-700 leading-relaxed indent-8">
              I am a **final-year Information Systems undergraduate student**
              who is passionate and focused on web development, particularly in
              the **Backend division**. I have experience in building reliable
              and efficient web applications using technologies like Node.js,
              Express.js, and TypeScript.
            </p>

            <p className="text-xl text-gray-700 leading-relaxed indent-8">
              I am proficient in database management with **PostgreSQL** and
              **MySQL**, and have a strong interest in continually exploring new
              technologies such as N8N and process automation. I am committed to
              contributing to the development of innovative technological
              solutions.
            </p>

            <p className="text-xl text-gray-600 font-medium italic pt-4 text-center">
              "Committed to efficient, scalable, and innovative technological
              solutions."
            </p>
          </div>

          {/* Quick Details */}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;

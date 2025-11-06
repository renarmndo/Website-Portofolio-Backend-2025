// components/Footer.tsx

import Link from "next/link";

const Footer: React.FC = () => {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Me", href: "#about" },
    { name: "My Projects", href: "#projects" },
    { name: "Tech Stack", href: "#tech-stack" },
  ];

  return (
    <footer className="bg-black border-t border-gray-900 text-white py-10 px-4 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* --- Tautan Cepat & Info Dasar (Diposisikan di atas Copyright) --- */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 border-b border-gray-800 pb-8 mb-6">
          {/* Info Utama */}
          <div className="space-y-2 sm:col-span-1">
            <h3 className="text-xl font-bold text-white">RENDANI A H</h3>
            <p className="text-gray-400 text-sm">
              Backend Developer | Node.js, Express.js.
            </p>
          </div>

          {/* Tautan Cepat */}
          <div className="sm:col-span-2 flex flex-wrap gap-x-6 gap-y-2 justify-start sm:justify-end">
            {quickLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[#A7A7A7] hover:text-white text-sm transition duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* --- Copyright --- */}
        <div className="text-center text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} RENDANI A H HUTAGAOL. All Rights
          Reserved. | Built with Next.js & Tailwind CSS.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

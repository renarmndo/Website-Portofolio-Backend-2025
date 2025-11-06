// components/ContactUs.tsx
"use client";

import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  Twitter,
  Send,
} from "lucide-react";

const ContactUs: React.FC = () => {
  // Ganti dengan data kontak dan link Anda yang sebenarnya
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      detail: "rendani.backenddeveloper@gmail.com",
      href: "mailto:rendani.backenddeveloper@gamil.com",
    },
    {
      icon: Phone,
      label: "Telepon",
      detail: "+62 812 XXXX XXXX",
      href: "tel:+62812XXXXXXXX",
    },
    {
      icon: MapPin,
      label: "Lokasi",
      detail: "Tangerang Selatan, Indonesia",
      detailOnly: true,
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      name: "GitHub",
      href: "https://github.com/RENDANIAHHUTAGAOL",
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      href: "https://linkedin.com/in/rendaniahhutagaol",
    },
    {
      icon: Twitter,
      name: "Twitter",
      href: "https://twitter.com/rendaniahhutagaol",
    },
  ];

  return (
    <section
      id="contact"
      className="bg-black text-white pt-16 px-4 sm:px-8 lg:px-12 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-center mb-16">
          Get In <span className="text-purple-500">Touch</span>
        </h2>

        {/* --- Konten Kontak & Form Placeholder (2 Kolom) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Kolom Kiri: Info Kontak & Sosial */}
          <div className="md:col-span-1 space-y-10">
            <h3 className="text-2xl font-bold mb-4 text-[#A7A7A7]">
              Contact Details
            </h3>

            {/* Detail Kontak */}
            <ul className="space-y-6">
              {contactInfo.map((item) => (
                <li key={item.label} className="flex items-center space-x-4">
                  <item.icon className="w-6 h-6 text-purple-400 shrink-0" />
                  <div>
                    <span className="text-sm font-medium text-white block">
                      {item.label}
                    </span>
                    <p className="text-gray-400 text-base hover:text-white transition duration-300">
                      {item.href ? (
                        <Link href={item.href}>{item.detail}</Link>
                      ) : (
                        item.detail
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Media Sosial */}
            <div className="pt-6 border-t border-gray-800">
              <h4 className="text-lg font-semibold text-[#A7A7A7] mb-4">
                Connect with Me
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    className="p-3 bg-gray-900 rounded-full text-[#A7A7A7] hover:bg-blue-600 hover:text-white transition duration-300 shadow-md"
                  >
                    <link.icon className="w-5 h-5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Placeholder Formulir */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-6 text-[#A7A7A7]">
              Send Me a Message
            </h3>

            <div className="bg-gray-900 p-8 rounded-xl shadow-2xl space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-purple-500 focus:ring-purple-500 transition duration-300 text-white placeholder-gray-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-purple-500 focus:ring-purple-500 transition duration-300 text-white placeholder-gray-500"
              />
              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-purple-500 focus:ring-purple-500 transition duration-300 text-white placeholder-gray-500"
              />
              <button className="flex items-center justify-center bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-full transition duration-300 shadow-lg">
                Send Message <Send className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;

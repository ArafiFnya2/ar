"use client";

import { useState } from "react";


const AnimatedText = ({ text = 0, isMenuOpen }) => {
  return (
    <span className="relative inline-flex overflow-hidden">
      {text.split("").map((char, i) => (
        <span key={i} className="relative inline-block overflow-hidden">
          <span
            className={`inline-block transition-transform duration-500 ease-out

            ${isMenuOpen ? "translate-y-0" : "translate-y-full"}

            group-hover:-translate-y-full`}
            style={{
              transitionDelay: isMenuOpen ? `${i * 50}ms` : "0ms",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>

          <span
            className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0"
            style={{
              transitionDelay: `${i * 50}ms`,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </span>
  );
};

const GmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
  </svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const WhatsappIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const navItems = [
  { id: "/01", label: "WORKS", href: "works" },
  { id: "/02", label: "CONTACT", href: "contact" },
  { id: "/03", label: "ABOUT ME", href: "about" },
];

const socialItems = [
  {
    icon: <GmailIcon />,
    href: "https://mail.google.com/mail/u/0/?fs=1&to=Raffiluthfiansyah@gmail.com&tf=cm",
  },
  {
    icon: <LinkedInIcon />,
    href: "https://www.linkedin.com/in/ar-raffi-luthfiansyah-249360341/",
  },
  { icon: <WhatsappIcon />, href: "https://wa.me/+6281251642090" },
  { icon: <InstagramIcon />, href: "https://www.instagram.com/lutfipakep/" },
];

function Navbar({ isDarkSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const barColor = menuOpen || isDarkSection ? "bg-white" : "bg-[#3a3a3a]";

  return (
    <>
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="fixed top-4 right-4 z-50 flex flex-col cursor-pointer md:top-6 md:right-6"
        aria-label="Menu"
      >
        <div
          className={`w-6 h-0.5 mb-1 transition-all duration-300 md:w-9 ${barColor} ${
            menuOpen ? "rotate-45 translate-y-1" : ""
          }`}
        />
        <div
          className={`w-6 h-0.5 mb-1 transition-all duration-300 md:w-9 ${barColor} ${
            menuOpen ? "-rotate-45 -translate-y-0.5" : ""
          }`}
        />
        <div
          className={`w-6 h-0.5 transition-all duration-300 md:w-9 ${barColor} ${
            menuOpen ? "-rotate-45 -translate-y-2" : ""
          }`}
        />
      </button>

      <div
        className={`fixed inset-0 z-40 bg-[#3A3A3A] transition-transform duration-1000 ease-in-out
        ${menuOpen ? "translate-x-0" : "translate-x-full pointer-events-none"}`}
      >
        <a
        href="/"
        >
        <img
          src="/assets/Logo2.png"
          alt="Logo"
          className="absolute top-4 left-4 z-50 w-12 md:w-16 md:top-0 md:left-2 md:ml-[4vw] cursor-pointer"
        />
</a>
        <nav className="ml-4 md:ml-[10vw] flex h-full flex-col justify-center gap-6 md:gap-10 px-4">
          {navItems.map((item, index) => (
            <div
              key={item.id}
              className={`transition-all duration-500 ease-out
              ${
                menuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: menuOpen ? `${index * 120}ms` : "0ms",
              }}
            >
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group inline-flex flex-col items-start font-[Neue75] text-white hover:text-[#4F6FFF] transition-colors duration-400"
              >
                <span className="mb-1 md:mb-2 text-xs md:text-sm opacity-60 leading-none space-mono-regular">
                  {item.id}
                </span>
                <span className="text-4xl md:text-8xl lg:text-[120px] leading-[0.85] overflow-hidden">
                  <AnimatedText
                    text={item.label}
                    isMenuOpen={menuOpen}
                    delay={menuOpen ? index * 120 + 200 : 0}
                  />
                </span>
              </a>
            </div>
          ))}
        </nav>

        <div
          className={`absolute right-4 md:right-10 top-1/2 -translate-y-1/2 flex flex-col gap-3 md:gap-4 transition-all duration-700 ease-out
          ${
            menuOpen
              ? "opacity-100 translate-x-0 delay-300"
              : "opacity-0 translate-x-10"
          }`}
        >
          {socialItems.map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-white text-black hover:bg-[#4F6FFF] hover:text-white transition-colors duration-300 rounded-sm"
            >
              {social.icon}
            </a>
          ))}
        </div>

        <div
          className={`absolute bottom-4 left-4 md:bottom-8 md:left-4 md:ml-[4vw] text-white text-xs font-light tracking-wide space-mono-regular transition-all duration-700 ease-out px-4 md:px-0
          ${
            menuOpen
              ? "opacity-60 translate-y-0 delay-500"
              : "opacity-0 translate-y-4"
          }`}
        >
          <p className="mb-1 uppercase">Copyright</p>
          <p>2026 Ar Raffi Luthfiansyah Hidayat</p>
        </div>
      </div>
    </>
  );
}

export default Navbar;

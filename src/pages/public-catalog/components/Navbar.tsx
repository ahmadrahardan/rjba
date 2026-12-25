import { useEffect, useState } from "react";
import loginImage from "../../../assets/logo.png";

const navigationLinks = [
  { label: "Beranda", href: "#home" },
  { label: "Unggulan", href: "#featured" },
  { label: "Tentang Kami", href: "#about" },
  { label: "Katalog", href: "#catalogue" },
  { label: "Lokasi", href: "#location" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 0);
    }

    function handleResize() {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const hasBackground = isScrolled || isMenuOpen;

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ease-in-out ${
        hasBackground
          ? "bg-[#F8FBFF] shadow-[0_4px_20px_rgba(14,59,126,0.06)]"
          : "bg-transparent shadow-none"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a
          href="#home"
          onClick={closeMenu}
          className="flex min-w-0 items-center gap-3"
        >
          <img
            src={loginImage}
            alt="Logo Aisha"
            className="h-10 w-10 shrink-0 object-contain"
          />

          <span className="min-w-0">
            <span className="block bg-linear-to-r from-[#05409C] via-[#064AB0] to-[#1063D2] bg-clip-text font-crimson text-base font-medium tracking-normal text-transparent sm:text-lg lg:text-xl">
              Rumah Jajanan Beku Aisha
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 font-jost text-sm font-bold uppercase tracking-wider text-[#142943] lg:flex">
          {navigationLinks.slice(2).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors duration-300 hover:text-[#0752BD]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          className="relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center text-[#064AB0] lg:hidden"
        >
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${
              isMenuOpen ? "translate-y-0 rotate-45" : "-translate-y-2"
            }`}
          />

          <span
            className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${
              isMenuOpen ? "scale-x-0 opacity-0" : "opacity-100"
            }`}
          />

          <span
            className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${
              isMenuOpen ? "translate-y-0 -rotate-45" : "translate-y-2"
            }`}
          />
        </button>
      </div>

      <div
        id="mobile-navigation"
        inert={!isMenuOpen}
        className={`absolute inset-x-0 top-full grid bg-[#F8FBFF] transition-all duration-300 ease-in-out lg:hidden ${
          isMenuOpen
            ? "visible grid-rows-[1fr] opacity-100 shadow-[0_12px_20px_rgba(14,59,126,0.08)]"
            : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 pb-5 pt-2 font-jost text-sm font-semibold text-[#142943] sm:px-8">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 transition-colors duration-300 hover:bg-[#EAF2FF] hover:text-[#0752BD]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

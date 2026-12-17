import { motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";

function Navbar({ theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Experience",
    "Contact",
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-5 left-1/2 -translate-x-1/2
      z-50 w-[92%] rounded-2xl
      border border-[var(--text-primary)]/10
      bg-[var(--nav-bg)]
      backdrop-blur-xl px-6 py-4
      shadow-[0_8px_32px_rgba(0,0,0,0.6),0_0_40px_rgba(80,60,140,0.08)]"
    >
      <div className="flex items-center justify-between">

        {/* Logo — starlight gradient */}
        <a href="#home" className="text-2xl font-bold text-[var(--text-primary)]">
          <span className="text-transparent bg-clip-text
            bg-gradient-to-r from-[#EDDFE0] to-[#B7B7B7]">
            SH
          </span>
          <span className="text-[#F5F5F7]/90">A.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="relative text-sm text-[var(--text-muted)]
              hover:text-[var(--text-primary)] transition
              group"
            >
              {link}
              {/* Starlight underline on hover */}
              <span className="absolute -bottom-1 left-0
                w-0 h-[1.5px]
                bg-gradient-to-r from-[#EDDFE0] to-[#B7B7B7]
                group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* CTA — glow pill */}
        <div className="hidden items-center gap-3 md:flex">
          {/* <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--text-primary)]/15 text-[var(--text-primary)] transition hover:bg-[var(--text-primary)]/10"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button> */}
          <a
            href="#contact"
            className="hidden md:block rounded-full
          bg-[var(--accent)] px-6 py-2 text-sm
          text-[var(--accent-contrast)] font-medium
          shadow-[0_0_20px_rgba(237,223,224,0.3)]
          hover:shadow-[0_0_30px_rgba(237,223,224,0.55)]
          hover:bg-[#F5F5F7] transition"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          {/* <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--text-primary)]/15 text-[var(--text-primary)]"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button> */}
          <button
            className="text-[var(--text-primary)]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-5 pt-6">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}

export default Navbar;
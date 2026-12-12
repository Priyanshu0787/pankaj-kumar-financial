import { useState } from "react";
import { NavLink } from "react-router-dom";
import { PUBLIC_NAV_LINKS } from "../routes.jsx";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E3E7E8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <NavLink
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 min-w-0"
        >
          <span className="h-9 w-9 shrink-0 rounded-lg bg-[#142B45] text-[#B89555] font-editorial font-bold text-base flex items-center justify-center border border-[#B89555]/40">
            PK
          </span>
          <div className="truncate">
            <span className="block font-bold text-sm sm:text-base text-[#142B45] truncate">
              Pankaj Kumar Financial Services
            </span>
            <span className="block text-[11px] text-[#5C6875] truncate">
              Bokaro Steel City, Jharkhand
            </span>
          </div>
        </NavLink>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 text-sm font-medium">
          {PUBLIC_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? "text-[#1F756F] font-semibold border-b-2 border-[#1F756F] pb-1"
                  : "text-[#5C6875] hover:text-[#142B45] transition-colors pb-1"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href="tel:9931178910"
            className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#142B45] text-[#142B45] hover:bg-[#142B45] hover:text-white transition-colors"
          >
            Call 9931178910
          </a>
          <NavLink
            to="/contact"
            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#1F756F] text-white hover:bg-[#142B45] transition-colors"
          >
            Book Consultation
          </NavLink>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 rounded-lg border border-[#E3E7E8] text-[#142B45] hover:bg-[#F7F5EF]"
        >
          <span className="text-xs font-semibold px-1">{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E3E7E8] px-4 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {PUBLIC_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "px-3 py-2 rounded-lg bg-[#F7F5EF] text-[#1F756F] font-semibold text-sm"
                    : "px-3 py-2 rounded-lg text-[#142B45] hover:bg-[#F7F5EF] text-sm font-medium"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#E3E7E8] flex flex-wrap gap-2">
            <a
              href="tel:9931178910"
              className="flex-1 text-center px-3 py-2 rounded-lg text-xs font-semibold border border-[#142B45] text-[#142B45]"
            >
              Call 9931178910
            </a>
            <NavLink
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center px-3 py-2 rounded-lg text-xs font-semibold bg-[#1F756F] text-white"
            >
              Book Consultation
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
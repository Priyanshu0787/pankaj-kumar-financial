import { NavLink } from "react-router-dom";
import { LEGAL_NAV_LINKS, PUBLIC_NAV_LINKS } from "../routes.jsx";

export default function Footer() {
  return (
    <footer className="bg-[#142B45] text-white border-t border-[#B89555]/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="font-editorial text-lg font-bold text-white">
            Pankaj Kumar Financial Services
          </p>
          <p className="mt-2 text-xs text-white/80 leading-relaxed">
            Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand
          </p>
          <p className="mt-2 text-xs text-[#B89555] font-medium">
            Mon–Sat, 10 AM–6 PM • Sunday Closed
          </p>
          <div className="mt-3 space-y-1 text-xs text-white/85">
            <p>
              Phone:{" "}
              <a href="tel:9931178910" className="underline hover:text-[#B89555]">
                9931178910
              </a>
            </p>
            <p>
              Email:{" "}
              <a href="mailto:pankajlicbokaro@gmail.com" className="underline hover:text-[#B89555]">
                pankajlicbokaro@gmail.com
              </a>
            </p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B89555]">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-xs text-white/85">
            {PUBLIC_NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="hover:text-[#B89555] transition-colors">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B89555]">
            Important Notice
          </p>
          <p className="mt-3 text-xs text-white/80 leading-relaxed">
            Independent advisory &amp; service assistance site. This is not the official corporate
            website of LIC, HDFC ERGO, Niva Bupa, Tata AIG, or any mutual fund AMC. Insurance and
            investments are subject to official terms, underwriting, and market risks; no returns,
            claims, or advisor onboarding outcomes are guaranteed.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs">
            {LEGAL_NAV_LINKS.map((item) => (
              <NavLink key={item.to} to={item.to} className="text-[#B89555] hover:underline">
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 sm:px-6 text-center text-xs text-white/70">
        © {new Date().getFullYear()} Pankaj Kumar Financial Services. All rights reserved.
      </div>
    </footer>
  );
}
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import { LEGAL_NAV_LINKS, PUBLIC_NAV_LINKS } from "./routes.jsx";

function RoutePlaceholder({ title, subtitle }) {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white border border-[#E3E7E8] rounded-2xl p-8 shadow-xs">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#142B45] text-[#B89555]">
          Phase 2 • Module 2.1 Router Shell
        </span>
        <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-[#142B45]">{title}</h1>
        <p className="mt-2 text-sm sm:text-base text-[#5C6875]">{subtitle}</p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#F7F5EF] text-[#142B45]">
        <header className="bg-white border-b border-[#E3E7E8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <NavLink to="/" className="font-bold text-base sm:text-lg text-[#142B45] truncate">
              Pankaj Kumar Financial Services
            </NavLink>
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-5 text-sm font-medium">
              {PUBLIC_NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    isActive
                      ? "text-[#1F756F] font-semibold underline underline-offset-4"
                      : "text-[#5C6875] hover:text-[#142B45]"
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </header>

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <RoutePlaceholder
                  title="Home"
                  subtitle="Design system tokens, fonts, and router active. Header, credential crest, 5-star facility rating, and corner assistant follow in Modules 2.2 and 2.3."
                />
              }
            />
            <Route
              path="/about"
              element={
                <RoutePlaceholder
                  title="About Pankaj Kumar"
                  subtitle="Biography, experience timeline, and verified credentials route."
                />
              }
            />
            <Route
              path="/services"
              element={
                <RoutePlaceholder
                  title="Insurance & Financial Services"
                  subtitle="LIC life-insurance assistance, health insurance, motor insurance, and mutual-fund-related services."
                />
              }
            />
            <Route
              path="/achievements"
              element={
                <RoutePlaceholder
                  title="Achievements & Trophy Gallery"
                  subtitle="Milestone timeline and redacted trophy/certificate photo showcase."
                />
              }
            />
            <Route
              path="/become-an-advisor"
              element={
                <RoutePlaceholder
                  title="Become an Advisor"
                  subtitle="Advisor recruitment overview, process, and candidate application route."
                />
              }
            />
            <Route
              path="/faqs"
              element={
                <RoutePlaceholder
                  title="Frequently Asked Questions"
                  subtitle="General educational FAQs and non-advisory disclosures."
                />
              }
            />
            <Route
              path="/contact"
              element={
                <RoutePlaceholder
                  title="Contact & Bokaro Office"
                  subtitle="Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand."
                />
              }
            />
            <Route
              path="/privacy-and-disclosures"
              element={
                <RoutePlaceholder
                  title="Privacy & Disclosures"
                  subtitle="Data privacy notice, consent terms, provider boundaries, and risk disclosures."
                />
              }
            />
            <Route
              path="/admin"
              element={
                <RoutePlaceholder
                  title="Admin Portal"
                  subtitle="Protected owner dashboard entry (authentication and CMS built in Phases 5–7)."
                />
              }
            />
            <Route
              path="*"
              element={
                <RoutePlaceholder
                  title="Page Not Found"
                  subtitle="The requested route does not exist."
                />
              }
            />
          </Routes>
        </main>

        <footer className="bg-[#142B45] text-white/90 text-xs py-6">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
            <span>Pankaj Kumar Financial Services • Bokaro Steel City, Jharkhand</span>
            <div className="flex items-center gap-4">
              {LEGAL_NAV_LINKS.map((item) => (
                <NavLink key={item.to} to={item.to} className="hover:text-[#B89555]">
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
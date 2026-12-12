import { BrowserRouter, Route, Routes } from "react-router-dom";
import CornerAssistant from "./components/CornerAssistant.jsx";
import CredentialCrest from "./components/CredentialCrest.jsx";
import FacilityRatingWidget from "./components/FacilityRatingWidget.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";

function RoutePlaceholder({ title, subtitle, showHomeExtras = false }) {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div className="bg-white border border-[#E3E7E8] rounded-2xl p-8 shadow-xs">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#142B45] text-[#B89555]">
          Phase 2 • Module 2.3 UI Shell
        </span>
        <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-[#142B45]">{title}</h1>
        <p className="mt-2 text-sm sm:text-base text-[#5C6875]">{subtitle}</p>
      </div>
      {showHomeExtras && (
        <>
          <CredentialCrest />
          <FacilityRatingWidget />
        </>
      )}
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#F7F5EF] text-[#142B45]">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <RoutePlaceholder
                  title="Home"
                  subtitle="Phase 2 design system shell complete with navigation, credential crest, 5-star facility feedback, and corner assistant. Full public pages begin in Phase 3."
                  showHomeExtras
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

        <Footer />
        <CornerAssistant />
      </div>
    </BrowserRouter>
  );
}
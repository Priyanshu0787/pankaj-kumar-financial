import { BrowserRouter, Route, Routes } from "react-router-dom";
import CornerAssistant from "./components/CornerAssistant.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import AchievementsPage from "./pages/AchievementsPage.jsx";
import BecomeAnAdvisorPage from "./pages/BecomeAnAdvisorPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import FaqsPage from "./pages/FaqsPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import PrivacyDisclosuresPage from "./pages/PrivacyDisclosuresPage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";

function RoutePlaceholder({ title, subtitle }) {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white border border-[#E3E7E8] rounded-2xl p-8 shadow-2xs">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#142B45] text-[#B89555]">
          Admin Route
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
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/become-an-advisor" element={<BecomeAnAdvisorPage />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-and-disclosures" element={<PrivacyDisclosuresPage />} />
            <Route
              path="/admin"
              element={
                <RoutePlaceholder
                  title="Admin Portal"
                  subtitle="Protected owner dashboard entry (database, authentication, CMS, and workflows built in Phases 4–7)."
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
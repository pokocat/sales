import { useState } from "react";
import { Toaster } from "sonner";
import { Hero } from "./components/Hero";
import { Navigation } from "./components/Navigation";
import { FeatureCards } from "./components/FeatureCards";
import { StatsPanel } from "./components/StatsPanel";
import { AISection } from "./components/AISection";
import { OnePersonCompany } from "./components/OnePersonCompany";
import { Footer } from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  const handleStart = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Toaster position="top-center" richColors />
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50 relative overflow-hidden">
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-300/10 via-transparent to-transparent rounded-full blur-2xl animate-pulse" />
          <div
            className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-teal-300/10 via-transparent to-transparent rounded-full blur-2xl animate-pulse"
            style={{ animationDelay: "1s" }}
          />
        </div>

        <div className="relative z-10">
          <Navigation
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />
          <Hero onStartClick={handleStart} />
          <FeatureCards />
          <StatsPanel />
          <AISection />
          <OnePersonCompany onStartClick={handleStart} />
          <Footer />
        </div>
      </div>
    </>
  );
}

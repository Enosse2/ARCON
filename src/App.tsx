import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import WorkProcess from "./components/WorkProcess";
import Portfolio from "./components/Portfolio";
import WhyChoose from "./components/WhyChoose";
import Testimonials from "./components/Testimonials";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [preselectBudget, setPreselectBudget] = useState(false);

  const handleBudgetRequest = () => {
    // Enable preselection flag
    setPreselectBudget(true);
    
    // Clear the flag shortly after to allow re-triggering if necessary
    setTimeout(() => {
      setPreselectBudget(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white text-cinza-texto font-sans selection:bg-azul-principal selection:text-white relative">
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <div id="app-content" className="animate-fade-in">
          {/* Header navigation bar */}
          <Navbar onBudgetRequest={handleBudgetRequest} />

          {/* Immersive core hero header */}
          <Hero />

          {/* Interactive stats / counters bar */}
          <Stats />

          {/* Narrative presentation row block */}
          <AboutUs />

          {/* Structured services catalogue cards grid */}
          <Services />

          {/* Methodic Work process steps timeline */}
          <WorkProcess />

          {/* Dynamic filtered images portfolio galleries */}
          <Portfolio />

          {/* Distinct corporate value guarantees list */}
          <WhyChoose />

          {/* Interactive automated critique testimonies slide */}
          <Testimonials />

          {/* Complete input proposal contacts area */}
          <ContactForm preselectBudget={preselectBudget} />

          {/* High contrast corporate footer */}
          <Footer />
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { AuditForm } from "./components/AuditForm";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { Dashboard } from "./components/Dashboard";
import { AIChatbot } from "./components/AIchatbot";

export default function App() {
  const [showDashboard, setShowDashboard] = useState(false);

  if (showDashboard) {
    return <Dashboard onClose={() => setShowDashboard(false)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onDashboardClick={() => setShowDashboard(true)} />
      <main>
        <Hero onDashboardClick={() => setShowDashboard(true)} />
        <Services />
        <About />
        <AuditForm />
        <Contact />
      </main>
      <WhatsAppFloat />
      <AIChatbot />
      <Footer />
    </div>
  );
}
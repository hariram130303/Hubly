import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./pages/user/Navbar";
import Hero from "./pages/user/Hero";
import LogosStrip from "./pages/user/LogosStrip";
import FeaturesSection from "./pages/user/FeaturesSection";
import PricingSection from "./pages/user/PricingSection";
import Footer from "./pages/user/Footer";
import ChatWidget from "./pages/user/ChatWidget";

import styles from "./styles/App.module.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div className={styles.app}>
              <Navbar />
              <main>
                <Hero />
                <LogosStrip />
                <FeaturesSection />
                <PricingSection />
              </main>
              <Footer />
              <ChatWidget />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import Menu from "./pages/Menu";
import Landing from "./pages/Landing";
import Footer from "./pages/Footer";
import AboutPage from "./pages/AboutPage";
import Service from "./pages/Service";
import Fleet from "./pages/Fleet";
import PortFolio from "./pages/PortFolio";
import Contactus from "./pages/Contactus";
import HSE from "./pages/HSE";
import ESE from "./pages/ESE";
import REP from "./pages/REP";
import DS from "./pages/DS";
import SRP from "./pages/SRP";
import NotFound from "./pages/NotFound";
import "./CSS/Landing.css";
import ScrollToHash from "./pages/ScrollToHash";
import WhatsAppFloat from "./pages/WhatsAppFloat";
import Hero from "./component/home/Hero";

import "./App.css";

const App = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === "/";

  return (
    <>
      <div className="w-full">
        <ScrollToHash />
        <Menu />
        {isLandingPage && <Hero />}

        <div
          className="w-full overflow-x-hidden"
          style={{ marginTop: isLandingPage ? "100vh" : "7vh" }}
        >
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/services" element={<Service />} />
            <Route
              path="/services/excavators-dumpers-on-hire"
              element={<Service />}
            />
            <Route path="/our-fleet-2" element={<Fleet />} />
            <Route path="/portfolio" element={<PortFolio />} />
            <Route
              path="/gallery"
              element={<Navigate to="/portfolio#gallery" replace />}
            />
            <Route path="/contact" element={<Contactus />} />
            <Route path="/hse" element={<HSE />} />
            <Route path="/ese" element={<ESE />} />
            <Route path="/rep" element={<REP />} />
            <Route path="/ds" element={<DS />} />
            <Route path="/srp" element={<SRP />} />
            <Route path="/services/mass-earth-excavation-2" element={<ESE />} />
            <Route path="/services/mass-rock-excavation" element={<REP />} />
            <Route path="*" element={<NotFound />} />
          </Routes>

          <Footer />
        </div>
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default App;

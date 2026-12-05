import { MotionConfig } from "framer-motion";
import { lazy, Suspense } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import Responsive from "../components/mobile/Responsive";
import ActionBar from "../components/layout/ActionBar";
import MobileFooter from "../components/layout/MobileFooter";
import MobileHero from "../features/home/mobile/MobileHero";
import MobileHeader from "../components/layout/MobileHeader";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { serviceAliases, services } from "../content/services";
import ScrollManager from "../components/layout/ScrollManager";
import WhatsAppButton from "../components/layout/WhatsAppButton";
import Hero from "../features/home/Hero";


const Home = lazy(() => import("../routes/Home"));
const About = lazy(() => import("../routes/About"));
const Services = lazy(() => import("../routes/Services"));
const Fleet = lazy(() => import("../routes/Fleet"));
const Portfolio = lazy(() => import("../routes/Portfolio"));
const Contact = lazy(() => import("../routes/Contact"));
const Hse = lazy(() => import("../routes/Hse"));
const ServiceDetail = lazy(() => import("../routes/ServiceDetail"));
const NotFound = lazy(() => import("../routes/NotFound"));

const App = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === "/";

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full">
        <ScrollManager />
        <Responsive desktop={<Header />} mobile={<MobileHeader />} />
        {isLandingPage && <Responsive desktop={<Hero />} mobile={<MobileHero />} />}

        <div
          className={`w-full overflow-x-hidden ${isLandingPage ? "mt-[100svh] md:mt-[100vh]" : "mt-[68px] md:mt-[7vh]"}`}
        >
          <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route
              path="/services/excavators-dumpers-on-hire"
              element={<Services />}
            />
            <Route path="/our-fleet-2" element={<Fleet />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route
              path="/gallery"
              element={<Navigate to="/portfolio#gallery" replace />}
            />
            <Route path="/contact" element={<Contact />} />
            <Route path="/hse" element={<Hse />} />
            {services.map((service) => (
              <Route key={service.path} path={service.path} element={<ServiceDetail id={service.id} />} />
            ))}
            {Object.entries(serviceAliases).map(([path, id]) => (
              <Route key={path} path={path} element={<ServiceDetail id={id} />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>

          <Responsive desktop={<Footer />} mobile={<MobileFooter />} />
          </Suspense>
        </div>
        {/* phones have the bar at the bottom instead of the floating button */}
        <div className="max-md:hidden">
          <WhatsAppButton />
        </div>
        {location.pathname !== "/contact" && <ActionBar />}
      </div>
    </MotionConfig>
  );
};

export default App;

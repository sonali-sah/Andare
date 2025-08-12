// src/App.jsx
import React from "react";
import Header from "./components/Header";
import NavbarComponent from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import DiversitySection from "./components/DiversitySection";
import FeaturedProducts from "./components/FeaturedProducts";
import OrganicSection from "./components/OrganicSection";
import ThoughtfulPackaging from "./components/ThoughtfulPackaging";
import SymbolismSection from "./components/SymbolismSection";
import SelfCareSection from "./components/SelfCareSection";
import IngredientsSection from "./components/IngredientsSection";
import PurityPromiseSection from "./components/PurtyPromiseSection";
import TestimonialSection from "./components/TestimonialSection";
import EmpowermentSection from "./components/EmpowermentSection";
import JoinUsSection from "./components/JoinUsSection";
import FooterSection from "./components/FooterSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <NavbarComponent />
      <HeroSection />
      <DiversitySection />
      <FeaturedProducts />
      <OrganicSection />
      <ThoughtfulPackaging />
      <SymbolismSection />
      <SelfCareSection />
      <IngredientsSection />
      <PurityPromiseSection />
      <TestimonialSection />
      <EmpowermentSection />
      <JoinUsSection />
      <FooterSection />
      <Footer />
    </>
  );
}

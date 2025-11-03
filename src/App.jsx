import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import Experiences from "./components/Experiences";
import Testimonials from "./components/Testimonials";
import Membership from "./components/Membership";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-white text-gray-900 antialiased">
      <Navbar />
      <main>
        <Hero />
        <Destinations />
        <Experiences />
        <Testimonials />
        <Membership />
      </main>
      <Footer />
    </div>
  );
}

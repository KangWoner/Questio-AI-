
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductOpal from './components/ProductOpal';
import Founder from './components/Founder';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <section id="product" className="py-20 bg-white">
          <ProductOpal />
        </section>
        <section id="founder" className="py-20 bg-gray-50">
          <Founder />
        </section>
        <section id="contact" className="py-20 bg-slate-900 text-white">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;

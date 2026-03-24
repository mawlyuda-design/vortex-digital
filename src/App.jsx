import React from 'react';
import './App.css';

function App() {
  return (
    <div className="vortex-app">
      {/* Navigasyon */}
      <nav className="nav-agency">
        <div className="logo-vortex">VORTEX<span>.</span></div>
        <div className="nav-links">
          <a href="#work">İŞLERİMİZ</a>
          <a href="#services">HİZMETLER</a>
          <a href="#contact">BİZE ULAŞIN</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-agency">
        <h1>GELECEĞİ <br /> <span className="outline-text">TASARLA.</span></h1>
        <p className="hero-sub">
          Vortex Digital, markanızı dijital dünyanın zirvesine taşıyan yaratıcı bir reklam ve tasarım ajansıdır.
        </p>
        <button className="cta-vortex">PROJE BAŞLAT</button>
      </header>

      {/* Services Section */}
      <section className="services-section" id="services">
        <div className="services-grid">
          <div className="service-item">
            <h3>BRANDING</h3>
            <p>Marka kimliğinizi 0'dan, akılda kalıcı ve etkileyici bir şekilde inşa ediyoruz.</p>
          </div>
          <div className="service-item">
            <h3>DIGITAL ADS</h3>
            <p>Hedef kitlenize en doğru kanallardan, en yaratıcı reklamlarla ulaşıyoruz.</p>
          </div>
          <div className="service-item">
            <h3>UI/UX DESIGN</h3>
            <p>Kullanıcıların aşık olacağı modern ve hızlı web arayüzleri tasarlıyoruz.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
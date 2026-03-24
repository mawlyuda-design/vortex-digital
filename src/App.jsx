import React from 'react';
import './App.css';

function App() {
  
  // Buton Tıklama Fonksiyonu
  const handleAction = (task) => {
    alert(`🚀 ${task} süreci başlatıldı! Ekibimiz sizinle iletişime geçecek.`);
  };

  return (
    <div className="container">
      <div className="blob" style={{top: '-10%', left: '-10%'}}></div>
      <div className="blob" style={{bottom: '-10%', right: '-10%'}}></div>

      <nav>
        <div className="logo">VORTEX<span>.</span>STUDIO</div>
        <div className="nav-links">
          <button className="btn-main" style={{padding: '10px 20px'}} onClick={() => handleAction('Ücretsiz Danışmanlık')}>Bize Yazın</button>
        </div>
      </nav>

      <header className="hero">
        <h1>SINIRLARI <br /> ZORLAYIN.</h1>
        <p>Yüksek performanslı dijital çözümler ve ödüllü tasarımlarla markanızı geleceğe taşıyoruz.</p>
        <button className="btn-main" onClick={() => handleAction('Proje Analizi')}>PROJE BAŞLAT</button>
      </header>

      <section className="services">
        <div className="card">
          <h3>Strateji</h3>
          <p>Veriye dayalı pazarlama planları ile rakiplerinizin önüne geçin.</p>
          <button onClick={() => handleAction('Strateji Planlama')} style={{marginTop: '20px', background: 'none', color: '#00ff88', border: 'none', cursor: 'pointer'}}>Detaylar →</button>
        </div>
        <div className="card">
          <h3>Geliştirme</h3>
          <p>En son teknolojilerle (React, Node.js) ultra hızlı web siteleri.</p>
          <button onClick={() => handleAction('Yazılım Geliştirme')} style={{marginTop: '20px', background: 'none', color: '#00ff88', border: 'none', cursor: 'pointer'}}>Detaylar →</button>
        </div>
        <div className="card">
          <h3>Tasarım</h3>
          <p>Kullanıcı deneyimini (UX) odağa alan estetik ve modern arayüzler.</p>
          <button onClick={() => handleAction('UI/UX Tasarımı')} style={{marginTop: '20px', background: 'none', color: '#00ff88', border: 'none', cursor: 'pointer'}}>Detaylar →</button>
        </div>
      </section>

      <footer style={{textAlign: 'center', padding: '50px', color: '#444'}}>
        © 2026 Vortex Studio. Tüm Hakları Saklıdır.
      </footer>
    </div>
  );
}

export default App;
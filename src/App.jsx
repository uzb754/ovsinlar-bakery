import React, { useState, useEffect } from 'react';
import './App.css';

// Rasmlar (Assets papkangizda borligiga ishonch hosil qiling)
import logo from './assets/logo.png';
import rasmA from './assets/A.png';
import rasmKarusel from './assets/karusel.png';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // BOT SOZLAMALARI
  const BOT_TOKEN = "7544062325:AAH_your_token_here"; 
  const CHAT_ID = "YOUR_CHAT_ID";

  const slides = [
    { img: rasmA, title: "Lazzat va Sifat ", subtitle: "Markazi." },
    { img: rasmKarusel, title: "Shirinliklar ", subtitle: "Dunyosi." }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const sendToBot = (e) => {
    e.preventDefault();
    const { name, tel, order } = e.target.elements;
    const message = `🚀 YANGI BUYURTMA!\n👤 Ism: ${name.value}\n📞 Tel: ${tel.value}\n🎂 Buyurtma: ${order.value}`;

    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
    }).then(() => {
      alert("Buyurtmangiz yuborildi!");
      setIsModalOpen(false);
    });
  };

  return (
    <div className="app-container">
      {/* NAVBAR */}
      <nav className="navbar container">
        <div className="logo-wrapper">
          <img src={logo} alt="Logo" className="site-logo" />
          <span className="logo-text">OVSINLAR.</span>
        </div>
        <ul className="nav-links">
          <li onClick={() => setActiveTab('home')} className={activeTab === 'home' ? 'active' : ''}>Bosh sahifa</li>
          <li onClick={() => setActiveTab('menu')} className={activeTab === 'menu' ? 'active' : ''}>Mahsulotlar</li>
          <li onClick={() => setActiveTab('about')} className={activeTab === 'about' ? 'active' : ''}>Biz haqimizda</li>
        </ul>
        <button className="btn-black" onClick={() => setIsModalOpen(true)}>Bog'lanish</button>
      </nav>

      <main>
        {/* HOME SECTION */}
        {activeTab === 'home' && (
          <section className="hero-section container">
            <div className="hero-card" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${slides[currentSlide].img})` }}>
              <div className="hero-content">
                <span className="mini-badge">YANGI TA'MLAR MARKAZI</span>
                <h1>{slides[currentSlide].title} <span>{slides[currentSlide].subtitle}</span></h1>
                <p>Toshkent, Sergeli, Qumariq ko'chasidagi eng shirin maskan.</p>
                <div className="hero-btns">
                  <button className="btn-gold" onClick={() => setIsModalOpen(true)}>Buyurtma berish</button>
                  <button className="btn-outline-white" onClick={() => setActiveTab('about')}>Batafsil</button>
                </div>
              </div>
              <div className="carousel-dots">
                {slides.map((_, i) => <span key={i} className={`dot ${currentSlide === i ? 'active' : ''}`}></span>)}
              </div>
            </div>
          </section>
        )}

        {/* MAHSULOTLAR SECTION */}
        {activeTab === 'menu' && (
          <section className="menu-page container">
            <div className="search-area">
              <input type="text" placeholder="Mahsulotlarni qidirish..." className="search-input" />
              <div className="filter-group">
                <button className="filter-btn active">Hammasi</button>
                <button className="filter-btn">Shirinliklar</button>
                <button className="filter-btn">Ichimliklar</button>
              </div>
            </div>
            <div className="menu-grid">
              {[
                { name: "Asalli Klassik", price: "140,000 UZS", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587" },
                { name: "Americano Arabica", price: "22,000 UZS", img: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f" },
                { name: "Shokoladli Tort", price: "180,000 UZS", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587" }
              ].map((item, index) => (
                <div className="product-card" key={index}>
                  <div className="img-holder">
                    <img src={item.img} alt={item.name} />
                    <button className="add-to-cart" onClick={() => setIsModalOpen(true)}>+</button>
                  </div>
                  <div className="product-info">
                    <h4>{item.name}</h4>
                    <p className="price">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* BIZ HAQIMIZDA SECTION (O'SHA GRID DIZAYN) */}
        {activeTab === 'about' && (
          <section className="about-page container">
            <div className="about-grid">
              <div className="about-image-wrapper">
                <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571" alt="Interyer" />
              </div>
              <div className="about-text-content">
                <span className="mini-badge">BIZNING TARIXIMIZ</span>
                <h2>An'analar va Zamonaviy <br/> <span>Ta'm Uyg'unligi</span></h2>
                <p><b>Ovsinlar Bakery</b> — bu shunchaki qandolatxona emas, bu har bir mahsulotga mehr berib tayyorlanadigan oilaviy maskandir.</p>
                <div className="features-list">
                  <div className="feature-item"><span className="check-icon">✓</span> <p>Yangi va tabiiy mahsulotlar</p></div>
                  <div className="feature-item"><span className="check-icon">✓</span> <p>Malakali qandolatchilar</p></div>
                  <div className="feature-item"><span className="check-icon">✓</span> <p>Individual yondashuv</p></div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* MODAL OYNA */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Buyurtma berish</h2>
            <form onSubmit={sendToBot}>
              <input type="text" name="name" placeholder="Ismingiz" required />
              <input type="tel" name="tel" placeholder="Telefon raqamingiz" required />
              <textarea name="order" placeholder="Nima buyurtma bermoqchisiz?" required></textarea>
              <div className="modal-actions">
                <button type="submit" className="btn-gold">Yuborish</button>
                <button type="button" className="btn-outline" onClick={() => setIsModalOpen(false)}>Yopish</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer container">
        <div className="footer-main">
          <div className="footer-col"><h3>OVSINLAR.</h3><p>Sifatli mahsulotlar brendi.</p></div>
          <div className="footer-col"><h4>MANZIL</h4><p>Sergeli tumani, Qumariq ko'chasi</p></div>
          <div className="footer-col"><h4>ALOQA</h4><p>+998 908101026</p></div>
        </div>
        <div className="footer-bottom">
          <p>Sayt yaratuvchisi: <span className="dev">Develomper_uzb</span></p>
        </div>
      </footer>
    </div>
  );
}

export default App;
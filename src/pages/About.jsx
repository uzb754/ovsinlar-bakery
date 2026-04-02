import React from 'react';

const About = () => {
  return (
    <section className="about-page container">
      {/* Yuqori qism: Sarlavha */}
      <div className="about-header">
        <span className="mini-badge">BIZNING TARIX</span>
        <h1>An'analar va Zamonaviy <span>Ta'm Uyg'unligi</span></h1>
      </div>

      <div className="about-grid">
        {/* Chap tomonda rasm */}
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1500&auto=format&fit=crop" alt="Bakery Process" />
        </div>

        {/* O'ng tomonda matn */}
        <div className="about-text">
          <h3>Sifat biz uchun birinchi o'rinda</h3>
          <p>
            <b>Ovsinlar Bakery and Cake</b> — bu shunchaki qandolatxonasi emas, 
            bu har bir mahsulotga mehr berib tayyorlanadigan maskandir. Bizning 
            tariximiz oddiy oilaviy reseptlardan boshlangan va bugungi kunda 
            Sergeli tumanidagi eng sevimli maskanlardan biriga aylandi.
          </p>
          
          <div className="about-features">
            <div className="feature-item">
              <span>✓</span>
              <p>Har kuni yangi va tabiiy mahsulotlar</p>
            </div>
            <div className="feature-item">
              <span>✓</span>
              <p>Malakali qandolatchilar mahorati</p>
            </div>
            <div className="feature-item">
              <span>✓</span>
              <p>Maxsus buyurtmalar uchun individual yondashuv</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
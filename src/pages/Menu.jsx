import React, { useState } from 'react';

const Menu = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Hammasi");

  const products = [
    { name: "Asalli Klassik", price: "140,000 UZS", category: "Shirinliklar", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" },
    { name: "Americano Arabica", price: "22,000 UZS", category: "Ichimliklar", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500" },
    { name: "Uy Chuchvarasi", price: "60,000 UZS", category: "Taomlar", img: "https://images.unsplash.com/photo-1541529086526-db283c563270?w=500" },
    { name: "Shokoladli Tort", price: "180,000 UZS", category: "Shirinliklar", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" }
  ];

  // Qidiruv va Kategoriya bo'yicha filtrlaymiz
  const filteredProducts = products.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "Hammasi" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="menu-container">
      {/* QIDIRUV SATRI */}
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Pishiriqlarni qidirish..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* FILTR TUGMALARI */}
      <div className="filter-buttons">
        {["Hammasi", "Shirinliklar", "Ichimliklar", "Taomlar"].map(cat => (
          <button 
            key={cat}
            className={activeCategory === cat ? "active-filter" : ""}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item, index) => (
            <div className="card" key={index}>
              <img src={item.img} alt={item.name} className="card-img" />
              <div className="card-body">
                <div className="card-title">{item.name}</div>
                <div className="card-price">{item.price}</div>
              </div>
            </div>
          ))
        ) : (
          <p style={{textAlign: 'center', gridColumn: '1/-1', padding: '40px'}}>Hech narsa topilmadi...</p>
        )}
      </div>
    </div>
  );
};

export default Menu;
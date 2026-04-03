import { useState } from 'react';

function Menu() {
  const [products] = useState([
    { id: 1, nomi: "Pahlava", turi: "Shirinliklar", narxi: "25 000" },
    { id: 2, nomi: "Turk kofesi", turi: "Ichimliklar", narxi: "15 000" },
    { id: 3, nomi: "Chak-chak", turi: "Shirinliklar", narxi: "20 000" },
    { id: 4, nomi: "Limonad", turi: "Ichimliklar", narxi: "10 000" }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("Hammasi");

  const filtered = products.filter(p => 
    p.nomi.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (category === "Hammasi" || p.turi === category)
  );

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <input 
        type="text" 
        placeholder="Qidirish..." 
        style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ccc', marginBottom: '15px' }}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        {["Hammasi", "Shirinliklar", "Ichimliklar"].map(c => (
          <button 
            key={c} 
            onClick={() => setCategory(c)}
            style={{ 
              padding: '8px 15px', borderRadius: '8px', border: '1px solid #ddd',
              backgroundColor: category === c ? 'black' : 'white',
              color: category === c ? 'white' : 'black',
              cursor: 'pointer'
            }}
          >{c}</button>
        ))}
      </div>

      {filtered.map(p => (
        <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #eee' }}>
          <div>
            <div style={{ fontWeight: 'bold' }}>{p.nomi}</div>
            <div style={{ fontSize: '12px', color: '#888' }}>{p.turi}</div>
            <div style={{ marginTop: '5px' }}>{p.narxi} so'm</div>
          </div>
          <button style={{ width: '35px', height: '35px', borderRadius: '50%', border: 'none', backgroundColor: '#f0f0f0', cursor: 'pointer' }}>+</button>
        </div>
      ))}
    </div>
  );
}

export default Menu;
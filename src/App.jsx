import { useState } from 'react';
import Home from './Home';
import Menu from './Menu';
import About from './About';

function App() {
  const [currentPage, setCurrentPage] = useState('Home');

  // Navigatsiya menyusi uslubi
  const navStyle = {
    display: 'flex',
    gap: '20px',
    padding: '20px',
    background: '#f8f8f8',
    justifyContent: 'center',
    borderBottom: '1px solid #ddd'
  };

  const linkStyle = (page) => ({
    cursor: 'pointer',
    fontWeight: currentPage === page ? 'bold' : 'normal',
    textDecoration: currentPage === page ? 'underline' : 'none',
    color: 'black'
  });

  return (
    <div>
      <nav style={navStyle}>
        <span style={linkStyle('Home')} onClick={() => setCurrentPage('Home')}>Bosh sahifa</span>
        <span style={linkStyle('Menu')} onClick={() => setCurrentPage('Menu')}>Menyu</span>
        <span style={linkStyle('About')} onClick={() => setCurrentPage('About')}>Biz haqimizda</span>
      </nav>

      <div style={{ padding: '20px' }}>
        {currentPage === 'Home' && <Home />}
        {currentPage === 'Menu' && <Menu />}
        {currentPage === 'About' && <About />}
      </div>
    </div>
  );
}

export default App;
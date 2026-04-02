import React, { useState } from 'react'; // useState qo'shildi
import { Routes, Route } from 'react-router-dom';
import Header from './componets/Header';
import Sidebar from './componets/Sidebar';
import Glavni from './glavni/Glavni';
import Shorts from './shorts/SHorts';
import Obuna from './obuna/Obuna';
import Profil from './profil/Profil';
import ThemeProvider from './ThemeContext/ThemeContext';
import Apinijoylashtirish from './api/Apinijoylashtirish';

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const handleSearch = (text) => {
    setSearchQuery(text);
  };

  return (
    <ThemeProvider>
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Header onSearch={handleSearch} />
          
          <div className="page-wrapper">
            <Routes>
              <Route path="/" element={<Glavni searchQuery={searchQuery} />} />
              <Route path="/glavni" element={<Glavni searchQuery={searchQuery} />} />
              <Route path="/shorts" element={<Shorts />} />
              <Route path="/obuna" element={<Obuna />} />
              <Route path="/profil" element={<Profil />} />
              <Route path="/api" element={<Apinijoylashtirish />} />
            </Routes>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
import React, { useContext, useState } from "react";
import { ThemeContext } from "../ThemeContext/ThemeContext";
import { 
  FaYoutube, FaMicrophone, FaTimes, FaMoon, FaSun, 
  FaUserCircle, FaSignOutAlt, FaQuestionCircle, 
  FaBell, FaBellSlash, FaTrashAlt, FaHistory 
} from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import "./header.css";

const translations = {
  uz: {
    search: "Qidiruv",
    settings: "Sozlamalar",
    lang: "Tilni tanlang",
    theme: "Mavzu",
    myChannel: "Mening kanalim",
    signOut: "Chiqish",
    help: "Yordam",
    dark: "Tungi",
    light: "Kungi",
    notifications: "Bildirishnomalar",
    clearSearch: "Qidiruvni tozalash",
    history: "Tarixni ko'rish"
  },
  en: {
    search: "Search",
    settings: "Settings",
    lang: "Select Language",
    theme: "Theme",
    myChannel: "My Channel",
    signOut: "Sign Out",
    help: "Help",
    dark: "Dark",
    light: "Light",
    notifications: "Notifications",
    clearSearch: "Clear Search",
    history: "View History"
  },
  ru: {
    search: "Поиск",
    settings: "Настройки",
    lang: "Выберите язык",
    theme: "Тема",
    myChannel: "Мой канал",
    signOut: "Выйти",
    help: "Справка",
    dark: "Темный",
    light: "Светлый",
    notifications: "Уведомления",
    clearSearch: "Очистить поиск",
    history: "История"
  },
};

const Header = ({ onSearch }) => {
  const {
    darkMode,
    setDarkMode,
    lang,
    setLang,
    profileName,
    profileColor,
  } = useContext(ThemeContext);

  const [modalOpen, setModalOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [notifOn, setNotifOn] = useState(true); // Bildirishnomalar holati

  const t = translations[lang] || translations.uz;

  const handleSearchSubmit = () => {
    if (searchText.trim()) {
      onSearch(searchText);
    }
  };

  const handleMic = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Sizning brauzeringiz mikrafonni qo'llab-quvvatlamaydi");
      return;
    }
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = lang === "uz" ? "uz-UZ" : lang === "ru" ? "ru-RU" : "en-US";
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSearchText(transcript);
      onSearch(transcript); 
    };
  };

  // Yangi Funkisiyalar
  const goToMyChannel = () => {
    window.open("https://www.youtube.com/@sizning_kanalingiz", "_blank");
    setModalOpen(false);
  };

  const clearSearchInput = () => {
    setSearchText("");
    onSearch(""); // Glavnini boshlang'ich holatga qaytarish
    alert(t.clearSearch);
    setModalOpen(false);
  };

  const toggleNotifications = () => {
    setNotifOn(!notifOn);
    // Real loyihada bu yerda notification API chaqiriladi
  };

  const handleLogout = () => {
    alert(lang === "uz" ? "Tizimdan chiqildi" : "Signed out");
    setModalOpen(false);
  };

  return (
    <>
      <header className="header">
        <div className="logo-section" onClick={() => window.location.reload()}>
          <FaYoutube size={30} color="red" />
          <span className="logo-text">YouTube</span>
        </div>

        <div className="search-container">
          <div className="search-box">
            <input
              type="text"
              placeholder={t.search}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit()}
            />
            <button className="search-btn" onClick={handleSearchSubmit}>
              <IoSearch size={22} />
            </button>
          </div>
          <button className="mic-btn" onClick={handleMic} title="Ovozli qidiruv">
            <FaMicrophone size={18} />
          </button>
        </div>

        <div className="actions-section">
          <button
            className="profile-btn"
            onClick={() => setModalOpen(true)}
            style={{ backgroundColor: profileColor }}
          >
            {profileName ? profileName.charAt(0).toUpperCase() : "U"}
          </button>
        </div>
      </header>

      {modalOpen && (
        <div className="modal-container">
          <div className="modal-overlay" onClick={() => setModalOpen(false)}></div>
          <div className="modal-content">
            <div className="modal-header">
              <div className="user-info-display">
                <span className="p-circle-large" style={{ backgroundColor: profileColor }}>
                   {profileName ? profileName.charAt(0).toUpperCase() : "U"}
                </span>
                <p>{profileName || "User"}</p>
              </div>
              <FaTimes className="modal-close" onClick={() => setModalOpen(false)} />
            </div>

            <div className="modal-menu">
              {/* 1. Mening kanalim */}
              <div className="menu-item" onClick={goToMyChannel}>
                <FaUserCircle size={20} />
                <span>{t.myChannel}</span>
              </div>

              {/* 2. Bildirishnomalar toggle */}
              <div className="menu-item" onClick={toggleNotifications}>
                {notifOn ? <FaBell size={20} color="#020810" /> : <FaBellSlash size={20} />}
                <span>{t.notifications}: {notifOn ? "ON" : "OFF"}</span>
              </div>

              <div className="menu-divider"></div>

              {/* 3. Til sozlamalari */}
              <div className="section-inline">
                <span>{t.lang}:</span>
                <div className="btn-group-mini">
                  <button className={lang === "uz" ? "active" : ""} onClick={() => setLang("uz")}>UZ</button>
                  <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
                  <button className={lang === "ru" ? "active" : ""} onClick={() => setLang("ru")}>RU</button>
                </div>
              </div>

              {/* 4. Mavzu sozlamalari */}
              <div className="menu-item" onClick={() => setDarkMode(!darkMode)}>
                {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
                <span>{t.theme}: {darkMode ? t.light : t.dark}</span>
              </div>

              <div className="menu-divider"></div>

              {/* 5. Qidiruvni tozalash */}
              <div className="menu-item" onClick={clearSearchInput}>
                <FaTrashAlt size={20} />
                <span>{t.clearSearch}</span>
              </div>

              {/* 6. Tarix (Simulyatsiya) */}
              <div className="menu-item" onClick={() => alert("History is coming soon...")}>
                <FaHistory size={20} />
                <span>{t.history}</span>
              </div>

              <div className="menu-divider"></div>

              {/* 7. Yordam va Chiqish */}
              <div className="menu-item" onClick={() => alert("Help Center")}>
                <FaQuestionCircle size={20} />
                <span>{t.help}</span>
              </div>

              <div className="menu-item logout" onClick={handleLogout}>
                <FaSignOutAlt size={20} />
                <span>{t.signOut}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
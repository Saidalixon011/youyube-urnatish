import React, { useContext } from "react";
import { ThemeContext } from "../ThemeContext/ThemeContext";
import { Link, useLocation } from "react-router-dom";
import { MdHome, MdOutlineExplore, MdSubscriptions, MdPerson } from "react-icons/md";
import './sidebar.css';

const Sidebar = () => {
  const { darkMode, lang } = useContext(ThemeContext);
  const location = useLocation();

  const menuItems = {
    uz: [
      { name: "Bosh sahifa", path: "/", icon: <MdHome /> },
      { name: "Shorts", path: "/shorts", icon: <MdOutlineExplore /> },
      { name: "Obunalar", path: "/obuna", icon: <MdSubscriptions /> },
      { name: "Profil", path: "/profil", icon: <MdPerson /> },
    ],
    en: [
      { name: "Home", path: "/", icon: <MdHome /> },
      { name: "Shorts", path: "/shorts", icon: <MdOutlineExplore /> },
      { name: "Subscriptions", path: "/obuna", icon: <MdSubscriptions /> },
      { name: "Profile", path: "/profil", icon: <MdPerson /> },
    ],
    ru: [
      { name: "Главная", path: "/", icon: <MdHome /> },
      { name: "Shorts", path: "/shorts", icon: <MdOutlineExplore /> },
      { name: "Подписки", path: "/obuna", icon: <MdSubscriptions /> },
      { name: "Профиль", path: "/profil", icon: <MdPerson /> },
    ],
  };

  const items = menuItems[lang] || menuItems.uz;

  return (
    <aside className={`sidebar ${darkMode ? "dark" : "light"}`}>
      <ul>
        {items.map((item) => (
          <li key={item.path} className={location.pathname === item.path ? "active" : ""}>
            <Link to={item.path}>
              <div className="icon-wrapper">{item.icon}</div>
              <span className="link-text">{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
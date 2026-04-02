import React, { useEffect, useState } from 'react';
import api from '../api/Apinijoylashtirish';
import './glavni.css';

const Glavni = ({ searchQuery }) => {
  const [videos, setVideos] = useState([]);
  const [active, setActive] = useState("Hammasi");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadVideos = async (query = "trending") => {
    setLoading(true);
    try {
      const vids = await api.fetchVideos(query, 20);
      setVideos(vids);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadVideos();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      loadVideos(searchQuery);
    }
  }, [searchQuery]);

  const handleCategory = (name, query) => {
    setActive(name);
    loadVideos(query);
  };

  // VIDEO KO'RISH REJIMI (Skrinshotdagi kabi)
  if (selectedVideo) {
    return (
      <div className="watch-page-container">
        {/* Chap tomon: Video pleer va ma'lumotlar */}
        <div className="watch-main-content">
          <div className="video-player-wrapper">
            <iframe
              src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1`}
              title={selectedVideo.title}
              allowFullScreen
            />
          </div>
          <div className="video-meta-data">
            <h1>{selectedVideo.title}</h1>
            <div className="meta-actions">
              <button className="back-btn-modern" onClick={() => setSelectedVideo(null)}>
                 Orqaga qaytish
              </button>
            </div>
            <p className="video-desc-text">{selectedVideo.description}</p>
          </div>
        </div>

        {/* O'ng tomon: Tavsiya etiladigan videolar (Sidebar) */}
        <div className="watch-sidebar">
          {videos.filter(v => v.id !== selectedVideo.id).map(v => (
            <div 
              key={v.id} 
              className="side-video-card"
              onClick={() => setSelectedVideo({
                id: v.id,
                title: v.snippet.title,
                description: v.snippet.description
              })}
            >
              <img src={v.snippet.thumbnails.medium.url} alt="" />
              <div className="side-video-info">
                <p className="side-v-title">{v.snippet.title}</p>
                <p className="side-v-channel">{v.snippet.channelTitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ASOSIY SAHIFA (Video Grid)
  return (
    <div className="glavni">
      <div className="category-bar">
        {["Hammasi", "Musiqa", "Gaming", "Jonli", "Sitkomlar", "Minecraft", "Komediya", "Rep", "Oyinlar", "Futbol"].map((cat) => (
          <button 
            key={cat}
            className={active === cat ? "active" : ""} 
            onClick={() => handleCategory(cat, cat === "Hammasi" ? "trending" : cat.toLowerCase())}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="loading">Yuklanmoqda...</p>
      ) : (
        <div className="video-grid">
          {videos.map(v => (
            <div
              key={v.id}
              className="video-card"
              onClick={() => setSelectedVideo({
                id: v.id,
                title: v.snippet.title,
                description: v.snippet.description
              })}
            >
              <img src={v.snippet.thumbnails.medium.url} alt="" />
              <div className="video-details">
                <p className="v-title">{v.snippet.title}</p>
                <p className="v-channel">{v.snippet.channelTitle}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Glavni;
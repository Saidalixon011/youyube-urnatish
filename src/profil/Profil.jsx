import React, { useEffect, useState } from "react";
import "./profil.css";

const Profil = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const savedVideos =
      JSON.parse(localStorage.getItem("repostVideos")) || [];
    setVideos(savedVideos);
  }, []);

  if (videos.length === 0) {
    return (
      <div className="profil-container">
        <h2>Repost yo'q</h2>
      </div>
    );
  }

  return (
    <div className="profil-container">
      <h2 className="title">Repost videolar</h2>

      <div className="video-list">
        {videos.map((video, index) => (
          <div key={index} className="video-card">
            <iframe
              src={`https://www.youtube.com/embed/${video.id}`}
              title="video"
              allowFullScreen
            />
            <h3>{video.channelTitle}</h3>
            <p>{video.description?.slice(0, 100)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Profil;
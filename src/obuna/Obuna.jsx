import React, { useEffect, useState } from "react";
import "./obuna.css";
const Obuna = () => {
  const [video, setVideo] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("obunaVideo"));
    setVideo(saved);
  }, []);

  if (!video) {
    return (
      <div className="obuna-container">
        <h2>Obuna video yo'q</h2>
      </div>
    );
  }
  return (
    <div className="obuna-container">
      <h2>Obuna video</h2>
      <div className="video-box">
        <iframe
          src={`https://www.youtube.com/embed/${video.id}`}
          title="video"
          allowFullScreen
        />
      </div>
      <h3>{video.channelTitle}</h3>
      <p>{video.description}</p>
    </div>
  );
};
export default Obuna;
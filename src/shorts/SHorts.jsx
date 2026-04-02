import React, { useEffect, useState, useCallback } from "react";
import {
  FaHeart,
  FaArrowUp,
  FaArrowDown,
  FaCommentDots,
  FaTimes,
  FaThumbsDown,
  FaShareAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import api from "../api/Apinijoylashtirish";
import "./shorts.css";

const randomWords = [
  "music",
  "football",
  "cars",
  "funny",
  "movies",
  "gaming",
  "news",
  "movie",
];

const Shorts = () => {
  const [videos, setVideos] = useState([]);
  const [index, setIndex] = useState(0);
  const [likesMap, setLikesMap] = useState({});
  const [likedMap, setLikedMap] = useState({});
  const [dislikedMap, setDislikedMap] = useState({});
  const [commentsMap, setCommentsMap] = useState({});
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const fetchRandomVideos = async () => {
    const query =
      randomWords[Math.floor(Math.random() * randomWords.length)];
    try {
      const vids = await api.fetchVideos(query, 20);
      setVideos(vids);
      setIndex(0);
    } catch (err) {
      console.error("Video fetch error:", err);
    }
  };

  useEffect(() => {
    fetchRandomVideos();
  }, []);

  const next = useCallback(() => {
    if (index < videos.length - 1) setIndex(index + 1);
    else fetchRandomVideos();
  }, [index, videos]);

  const prev = useCallback(() => {
    if (index > 0) setIndex(index - 1);
  }, [index]);

  useEffect(() => {
    const wheel = (e) => (e.deltaY > 0 ? next() : prev());
    window.addEventListener("wheel", wheel);
    return () => window.removeEventListener("wheel", wheel);
  }, [next, prev]);

  const video = videos[index];

  if (!video)
    return (
      <h2 style={{ color: "white", textAlign: "center", marginTop: "50px" }}>
        Loading...
      </h2>
    );

  const currentLikes = likesMap[video.id] ?? 1200;
  const currentLiked = likedMap[video.id] ?? false;
  const currentDisliked = dislikedMap[video.id] ?? false;
  const currentComments = commentsMap[video.id] ?? [];

  const toggleLike = () => {
    setDislikedMap((prev) => ({
      ...prev,
      [video.id]: false,
    }));

    setLikesMap((prev) => ({
      ...prev,
      [video.id]: currentLiked ? currentLikes - 1 : currentLikes + 1,
    }));

    setLikedMap((prev) => ({
      ...prev,
      [video.id]: !currentLiked,
    }));
  };

  const toggleDislike = () => {
    setLikedMap((prev) => ({
      ...prev,
      [video.id]: false,
    }));

    setDislikedMap((prev) => ({
      ...prev,
      [video.id]: !currentDisliked,
    }));
  };

  const sendComment = () => {
    if (!text.trim()) return;
    setCommentsMap((prev) => ({
      ...prev,
      [video.id]: [...(prev[video.id] || []), text.trim()],
    }));
    setText("");
  };
  const subscribe = () => {
    localStorage.setItem("obunaVideo", JSON.stringify(video));
    navigate("/obuna");
  };
  const repost = () => {
    const existing =
      JSON.parse(localStorage.getItem("repostVideos")) || [];

    // duplicate oldini olish
    const alreadyExists = existing.find((v) => v.id === video.id);

    let updated;
    if (alreadyExists) {
      updated = existing;
    } else {
      updated = [video, ...existing];
    }

    localStorage.setItem("repostVideos", JSON.stringify(updated));
    navigate("/profil");
  };

  const share = () => {
    navigator.clipboard.writeText(
      `https://www.youtube.com/watch?v=${video.id}`
    );
    alert("Link nusxalandi!");
  };

  return (
    <div className="wrapper">
      <div className="center">
        <iframe
          width="400"
          height="700"
          src={`https://www.youtube.com/embed/${video.id}?autoplay=1&mute=1`}
          title="video"
          allowFullScreen
        />
        <div className="video-info">
          <div className="profile">
            <img
              src={video.channelAvatar || "https://via.placeholder.com/40"}
              alt="Profil"
              className="profile-pic"
            />
            <span className="channel-name">
              @{video.channelTitle || "Unknown"}
            </span>
            <button onClick={subscribe} className="subscribe-btn">
              Obuna
            </button>
          </div>

          <p className="description">
            {video.description || "No description"}
          </p>
        </div>
      </div>

      <div className="right">
        <div
          className={`icon-btn ${currentLiked ? "liked" : ""}`}
          onClick={toggleLike}
        >
          <FaHeart />
          <span>{currentLikes}</span>
        </div>

        <div
          className={`icon-btn ${currentDisliked ? "disliked" : ""}`}
          onClick={toggleDislike}
        >
          <FaThumbsDown />
        </div>

        <div className="icon-btn" onClick={() => setOpen(true)}>
          <FaCommentDots />
          <span>{currentComments.length}</span>
        </div>

        <div className="icon-btn" onClick={share}>
          <FaShareAlt />
        </div>

        <div className="icon-btn" onClick={repost}>
          <FaArrowUp />
        </div>

        <div className="icon-btn" onClick={prev}>
          <FaArrowUp />
        </div>

        <div className="icon-btn" onClick={next}>
          <FaArrowDown />
        </div>
      </div>

      <div className={`modal ${open ? "show" : ""}`}>
        <div className="top">
          <h3>Izohlar</h3>
          <FaTimes onClick={() => setOpen(false)} />
        </div>

        <div className="body">
          {currentComments.length === 0 ? (
            <p>Izoh yo'q</p>
          ) : (
            currentComments.map((c, i) => <p key={i}>{c}</p>)
          )}
        </div>

        <div className="input">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Izoh yoz..."
          />
          <button onClick={sendComment}>Yuborish</button>
        </div>
      </div>
    </div>
  );
};

export default Shorts;
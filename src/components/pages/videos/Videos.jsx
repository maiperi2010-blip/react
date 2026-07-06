import React, { useEffect, useState } from "react";
import axios from "axios";
import './Video.css' // Импортируем стили для видео!

const Videos = ({ movieId }) => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    async function getVideos() {
      try {
        let res = await axios(
          `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=45d1d56fc54beedb6c0207f9ac6cab7c&language=ru-RU`
        );
        setVideos(res.data.results.slice(0, 3)); // Берем первые 3 видео
      } catch (error) {
        console.error(error);
      }
    }
    if (movieId) getVideos();
  }, [movieId]);

  return (
    <div className="videos-section">
      <h3>Трейлеры и тизеры</h3>
      {/* Главный контейнер, который выстраивает плееры в ряд */}
      <div className="videos-container">
        {videos.map((el) => (
          <div className="video-frame-wrapper" key={el.id}>
            <iframe
              src={`https://www.youtube.com/embed/${el.key}`}
              title={el.name}
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Videos;
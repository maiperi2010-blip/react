import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Actors.css"; // Не забудь импортировать файл стилей!

const Actors = ({ actorId }) => {
  const [actors, setActors] = useState([]);

  useEffect(() => {
    async function getActors() {
      try {
        let res = await axios(
          `https://api.themoviedb.org/3/movie/${actorId}/credits?api_key=45d1d56fc54beedb6c0207f9ac6cab7c&language=ru-RU`
        );
        setActors(res.data.cast.slice(0, 10)); // Берем первых 10 актеров
      } catch (error) {
        console.error(error);
      }
    }
    if (actorId) getActors();
  }, [actorId]);

  return (
    <div className="actors-section">
      <h3>В главных ролях</h3>
      {/* Главный контейнер, который выстраивает всё в ряд */}
      <div className="actors-container">
        {actors.map((el) => (
          <div className="actor-card" key={el.id}>
            <img
              src={
                el.profile_path
                  ? `https://image.tmdb.org/t/p/w138_and_h175_face/${el.profile_path}`
                  : "https://via.placeholder.com/138x175?text=No+Image"
              }
              alt={el.name}
            />
            <div className="actor-info">
              <h4>{el.name}</h4>
              <p>{el.character}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Actors;
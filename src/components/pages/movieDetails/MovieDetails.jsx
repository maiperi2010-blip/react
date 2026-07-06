import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./MovieDetails.css";
import Videos from "../videos/Videos";
import Actors from "../actors/Actors";
import { MdFavorite, MdFavoriteBorder } from "react-icons/md"; 
import { MovieContext } from "../../context";

const MovieDetails = () => {
  const [movieDetails, setMovieDetails] = useState({});
  const { movieId } = useParams();
  const { favorite, setFavorite, api_key, language } = useContext(MovieContext);

  async function getMovieDetails() {
    const currentKey = api_key || "45d1d56fc54beedb6c0207f9ac6cab7c";
    try {
      let res = await axios(
        `https://api.themoviedb.org/3/movie/${movieId}?api_key=${currentKey}&language=${language}`
      );
      setMovieDetails(res.data);
    } catch (error) {
      console.error("Ошибка при получении деталей фильма:", error);
    }
  }

  useEffect(() => {
    getMovieDetails();
  }, [movieId, language]);

  function addToFavorite(e, movie) {
    e.preventDefault();
    if (!movie || !movie.id) return;

    const isExist = favorite.some((el) => el.id === movie.id);
    let updatedFavorite;

    if (isExist) {
      updatedFavorite = favorite.filter((el) => el.id !== movie.id);
    } else {
      updatedFavorite = [...favorite, movie];
    }

    setFavorite(updatedFavorite);
    localStorage.setItem("favorite", JSON.stringify(updatedFavorite));
  }

  const isMovieFavorite = favorite && favorite.some((el) => el.id === movieDetails.id);
  const ratingPercent = movieDetails.vote_average ? Math.round(movieDetails.vote_average * 10) : 0;

  return (
    <div id="movie-details-page" style={{ backgroundColor: "#0c111b", minHeight: "100vh" }}>
      {/* СЕКЦИЯ 1: ТОЛЬКО ПОСТЕР И ОПИСАНИЕ С ФОНОМ */}
      <div id="movieDetails" style={{
        background: `linear-gradient(to right, rgba(10.5, 10.5, 10.5, 1) 150px, rgba(10.5, 10.5, 10.5, 0.84) 100%), url(https://image.tmdb.org/t/p/w1920_and_h800_multi_faces/${movieDetails.backdrop_path})`
      }}>
        <div className="container">
          <div className="movieDetails">
            <div className="movieDetails--img">
              <img
                src={`https://image.tmdb.org/t/p/w300_and_h450_bestv2/${movieDetails.poster_path}`}
                alt={movieDetails.title}
              />
            </div>
            <div className="movieDetails--text">
              <h1>
                {movieDetails.title} <span>({movieDetails.release_date?.slice(0, 4)})</span>
              </h1>
              <div className="movieDetails--genres">
                <span>{movieDetails.release_date?.split('-').reverse().join('/')}</span>
                •
                <span>
                  {movieDetails.genres?.map((g) => g.name).join(", ")}
                </span>
                •
                <span>
                  {Math.floor(movieDetails.runtime / 60)}h {movieDetails.runtime % 60}m
                </span>
              </div>

              {/* РЯД 1: РЕЙТИНГ И ТРЕЙЛЕР */}
              <div className="rating-trailer-row">
                <div className="rating">
                  <span className="percent">{ratingPercent}%</span>
                  <span className="text">Рейтинг</span>
                </div>
                <div className="play-trailer">
                  <span>▶</span> Воспроизвести трейлер
                </div>
              </div>

              {/* РЯД 2: ТРИ КРУГЛЫЕ КНОПКИ ДЕЙСТВИЙ */}
              <div className="actions-buttons-row">
                <button type="button" className="circle-btn" title="Добавить в список">
                  <span style={{ color: "white", fontSize: "14px" }}>☰</span>
                </button>

                <button
                  type="button"
                  className={`circle-btn ${isMovieFavorite ? "active" : ""}`}
                  onClick={(e) => addToFavorite(e, movieDetails)}
                  title={isMovieFavorite ? "Удалить из избранного" : "Добавить в избранное"}
                >
                  {isMovieFavorite ? (
                    <MdFavorite style={{ color: "#ef476f", fontSize: "18px" }} />
                  ) : (
                    <MdFavoriteBorder style={{ color: "white", fontSize: "18px" }} />
                  )}
                </button>

                <button type="button" className="circle-btn" title="В список отслеживания">
                  <span style={{ color: "white", fontSize: "14px" }}>🔖</span>
                </button>
              </div>

              {movieDetails.tagline && (
                <p className="tagline">«{movieDetails.tagline}»</p>
              )}
              
              <h3>Обзор</h3>
              <p className="overview">
                {movieDetails.overview || "Описание фильма отсутствует."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* СЕКЦИЯ 2: АКТЕРЫ И ВИДЕО (ИДУТ НИЖЕ ПОД ФОНОМ) */}
      <div className="container" style={{ padding: "40px 0", color: "#ffffff" }}>
        <Actors actorId={movieId} />
        <hr style={{ borderColor: "rgba(255,255,255,0.1)", margin: "40px 0" }} />
        <Videos movieId={movieId} />
      </div>
    </div>
  );
};

export default MovieDetails;
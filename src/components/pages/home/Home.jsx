import React, { useEffect, useState } from "react";
import "./Home.css";
import { api_key } from "../../../API";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [allBackground, setallBackground] = useState("");
  const [movies, setMovies] = useState([]); 
  const [searchQuery, setSearchQuery] = useState("");

  async function getInitialMovies(key) {
    try {
      let res = await axios(
        `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=ru-RU&page=1`
      );
      let { results } = res.data;
      setMovies(results);

      if (results.length > 0) {
        let randomBg = Math.floor(Math.random() * results.length);
        setallBackground(results[randomBg].backdrop_path);
      }
    } catch (error) {
      console.error("Ошибка при загрузке популярных фильмов:", error);
    }
  }

  
  async function searchMovies(query, key) {
    if (!query.trim()) {
      
      getInitialMovies(key);
      return;
    }

    try {
      let res = await axios(
        `https://api.themoviedb.org/3/search/movie?api_key=${key}&language=ru-RU&query=${encodeURIComponent(query)}&page=1`
      );
      setMovies(res.data.results); 
    } catch (error) {
      console.error("Ошибка при поиске фильмов:", error);
    }
  }

 
  useEffect(() => {
    getInitialMovies(api_key);
  }, []);

  useEffect(() => {
    searchMovies(searchQuery, api_key);
  }, [searchQuery]);

  return (
    <div id="home-page">
      
      <div id="hero">
        <div
          className="hero"
          style={{
            background: `linear-gradient(to right, rgba(3,37,65, 0.8) 0%, rgba(3,37,65, 0.4) 100%), url(https://image.tmdb.org/t/p/w1920_and_h800_multi_faces/${allBackground}) no-repeat center/cover`,
          }}
        >
          <div className="container">
            <div className="home">
              <h1>Добро пожаловать.</h1>
              <h2>Миллионы фильмов, сериалов и людей. Исследуйте сейчас.</h2>
              <div className="search-bar">
                <input
                  type="text"
                  placeholder="Найти фильм, сериал, персону..."
                  value={searchQuery} 
                  onChange={(e) => setSearchQuery(e.target.value)} 
                />
                <button className="search-btn">Поиск</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="all-movies-section">
        <div className="container">
          
         
          <h2 className="section-title">
            {searchQuery ? `Результаты поиска: "${searchQuery}"` : "В тренде"}
          </h2>
          
          <div className="movies-grid">
            {movies && movies.length > 0 ? (
              movies.map((movie) => (
                <Link to={`/movieDetails/${movie.id}`} key={movie.id} className="movie-grid-card">
                  <div className="card-image">
                    <img 
                      src={movie.poster_path 
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
                        : "https://via.placeholder.com/500x750?text=Нет+постера"
                      } 
                      alt={movie.title} 
                    />
                  </div>
                  <div className="card-info">
                    <h4>{movie.title}</h4>
                    <p>{movie.release_date || "Дата неизвестна"}</p>
                  </div>
                </Link>
              ))
            ) : (
              <p style={{ color: "#000", textAlign: "center", width: "100%", padding: "20px" }}>
                Ничего не найдено по вашему запросу.
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
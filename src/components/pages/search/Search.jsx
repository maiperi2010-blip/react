import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";
// Точный путь: выходим из search -> pages -> components -> попадаем в src
import { api_key } from "../../../API"; 
import "./Search.css"; 

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchSearchResults() {
      if (!query.trim()) return;
      
      setLoading(true);
      try {
        let res = await axios(
          `https://api.themoviedb.org/3/search/movie?api_key=${api_key}&language=ru-RU&query=${encodeURIComponent(query)}&page=1`
        );
        setMovies(res.data.results || []);
      } catch (error) {
        console.error("Ошибка при поиске фильмов:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchSearchResults();
  }, [query]);

  return (
    <div id="srch-page">
      <div className="srch-container">
        <h2 className="srch-title">Результаты поиска по запросу: "{query}"</h2>
        
        {loading ? (
          <p className="srch-status">Ищем фильмы...</p>
        ) : movies && movies.length > 0 ? (
          <div className="srch-grid">
            {movies.map((movie) => (
              <Link to={`/movieDetails/${movie.id}`} key={movie.id} className="srch-card">
                <div className="srch-card-img">
                  <img 
                    src={movie.poster_path 
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
                      : "https://via.placeholder.com/500x750?text=Нет+постера"
                    } 
                    alt={movie.title} 
                  />
                </div>
                <div className="srch-card-info">
                  <h4>{movie.title}</h4>
                  <p>{movie.release_date || "Дата неизвестна"}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="srch-status">По вашему запросу ничего не найдено. Попробуйте ввести другое слово.</p>
        )}
      </div>
    </div>
  );
};

export default Search;
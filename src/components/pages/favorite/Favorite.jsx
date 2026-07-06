import React, { useContext } from "react"; 
import { MovieContext } from "../../context";
import { Link } from "react-router-dom";
import { FiTrash2 } from "react-icons/fi"; 
import './Favorite.css';

const Favorite = () => {
  const { favorite, setFavorite } = useContext(MovieContext);

  async function deleteFavorite(item) {
    let res = favorite.filter((el) => el.id !== item);
    setFavorite(res);
    localStorage.setItem("favorite", JSON.stringify(res));
  }

  return (
    <div id="favorite">
      <div className="container">
        <h1 className="favorite-title">Моё Избранное</h1>
        <div className="favorite-grid">
          {favorite && favorite.length > 0 ? (
            favorite.map((el) => (
              <div className="favorite-card" key={el.id}>
                <div className="card-img-wrapper">
                  
                  <Link to={`/movieDetails/${el.id}`}>
                    <img
                      src={`https://image.tmdb.org/t/p/w440_and_h660_face/${el.poster_path}`}
                      alt={el.title}
                    />
                  </Link>
                 
                  <button 
                    className="delete-btn" 
                    onClick={() => deleteFavorite(el.id)}
                    title="Удалить из избранного"
                  >
                    <FiTrash2 size={16} />
                  </button>
                  <div className="card-rating">
                    {el.vote_average ? Math.round(el.vote_average * 10) : 0}%
                  </div>
                </div>
                <div className="card-info">
                  <h2>{el.title}</h2>
                  <span>{el.release_date?.slice(0, 4)}</span>
                </div>
              </div>
            ))  
          ) : (
            <div className="empty-state">
              <p>Список избранного пуст</p>
              <Link to="/" className="back-home-btn">Найти фильмы</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Favorite;
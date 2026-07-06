import { Link } from "react-router-dom";
import "./Movie.css";

const MovieCard = ({ el }) => {
  return (
    <div>
      <div className="kinoCard">
        <Link to={`/movieDetails/${el.id}`}>
          <img 
            src={`https://image.tmdb.org/t/p/w440_and_h660_face/${el.poster_path}`} 
            alt={el.title} 
            width={200} 
          />
          {/* Текст теперь внутри ссылки, чтобы работал эффект при наведении */}
          <div className="movie-title">{el.title}</div>
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;
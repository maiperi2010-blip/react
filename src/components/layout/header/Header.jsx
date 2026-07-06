import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Header.css";
import headerLogo from "../../../assets/headerLogo.svg"; 
import { FaSearch } from "react-icons/fa";
import { MovieContext } from "../../context";

const Header = () => {
  
  const { language, setlanguage } = useContext(MovieContext);
  const nav = useNavigate();
  const [movieName, setMovieName] = useState("");

  function getSearchMovie() {
    if (movieName.trim()) {
      nav(`/search?query=${encodeURIComponent(movieName)}`);
    }
  }

  return (
    <div>
      <div id="header">
        <div className="container">
          <div className="header">
            <div className="headerNav">
              <Link to="/">
                <img src={headerLogo} alt="Logo" width={150} />
              </Link>
              <Link to="/popular">Популярные</Link>
              <Link to="/topRated">Топ рейтинг</Link>
              <Link to="/favorite">Избранное</Link>
            </div>
            
            <div className="two">
              <input
                value={movieName}
                type="text"
                placeholder="name"
                onChange={(e) => setMovieName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    getSearchMovie();
                  }
                }}
              />
              <div className="searchIcon">
                <a onClick={() => getSearchMovie()} style={{ cursor: "pointer" }}>
                  <FaSearch />
                </a>
              </div>
            </div>

          
            <select value={language} onChange={(e) => setlanguage(e.target.value)}>
              <option value={"en-US"}>EN</option>
              <option value={"ru-RU"}>RUS</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
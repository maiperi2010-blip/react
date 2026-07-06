import React, { useContext } from "react";
import { useEffect, useState } from "react";
import "./Popular.css";
import MovieCard from "../movieCard/MovieCard";
import axios from "axios";
import { api_key } from "../../../API";
import { MovieContext } from "../../context";

const Popular = () => {
  const [popular, setpopular] = useState([]);
  const { language } = useContext(MovieContext);

  async function getPopular() {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/popular?api_key=${api_key}&language=${language}&page=1`,
    );
    console.log(res);

    setpopular(res.data.results);
  }

  useEffect(() => {
    getPopular(api_key);
  }, [language]);
  return (
  <div className="popular">
    {popular.map((el) => (
      <MovieCard key={el.id} el={el} />
    ))}
  </div>
);
};



;

export default Popular;

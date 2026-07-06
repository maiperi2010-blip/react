import React, { useEffect, useState } from "react";
import { MovieContext } from ".";

const RootContext = ({ children }) => {
  const [language, setlanguage] = useState("en-US");
  const [dark, setDark] = useState(true);
  const [favorite, setFavorite] = useState([]);

  // Твой рабочий ключ API, чтобы он был доступен во всем проекте через контекст
  const api_key = "45d1d56fc54beedb6c0207f9ac6cab7c";

  function getFavorite() {
    let res = JSON.parse(localStorage.getItem("favorite")) || [];
    setFavorite(res);
  }

  useEffect(() => {
    getFavorite();
  }, []);

  return (
    
    <MovieContext.Provider value={{ language, setlanguage, dark, setDark, favorite, setFavorite, api_key }}>
      {children}
    </MovieContext.Provider>
  );
};

export default RootContext;

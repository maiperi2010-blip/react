import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/layout/header/Header';
import Home from './components/pages/home/Home';
import Popular from './components/pages/popular/Popular';
import TopRated from './components/pages/topRated/TopRated';
import MovieDetails from './components/pages/movieDetails/MovieDetails';
import Search from './components/pages/search/Search'
import Favorite from './components/pages/favorite/Favorite'
import Footer from './components/layout/footer/Footer';


const App = () => {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/popular" element={<Popular />} />
        <Route path="/topRated" element={<TopRated />} />
        <Route path="/movieDetails/:movieId" element={<MovieDetails />} />
        <Route path="/search/:movieName" element={<Search />} />
        <Route path='/favorite' element= {<Favorite/>} />
      </Routes>
      <Footer/>
    </div>
  );
};

export default App;
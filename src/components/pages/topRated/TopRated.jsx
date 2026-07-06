import React, { useContext, useEffect, useState } from 'react';
import './TopRated.css'
import axios from 'axios';
import MovieCard from '../movieCard/MovieCard';
import { api_key } from '../../../API';
import { MovieContext } from '../../context';

const TopRated = () => {
    const [TopRated, setTopRated] = useState([])
    const { language } = useContext(MovieContext);

    async function getTopRated(key) {
        let res = await axios(
          `https://api.themoviedb.org/3/movie/top_rated?api_key=${key}&language=${language}&page=1`,
        );
        setTopRated(res.data.results);
        // console.log(res.data.results);
    };

    useEffect(() =>{
            getTopRated(api_key);
        },[language]);
    return (
        <div className='popular'>
            {TopRated.map((el) =>(
                <MovieCard el= {el} />
            ))}
        </div>
    );
};

export default TopRated;
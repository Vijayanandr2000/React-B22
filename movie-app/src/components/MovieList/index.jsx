import React, { useEffect, useState, useContext } from "react";
import MovieCard from "../MovieCard";
import "./style.css";

import { MovieContext } from "../../context/MovieContext";

const MovieList = () => {
  const { page, loading, setLoading } = useContext(MovieContext);

  const [movieList, setMovieList] = useState([]);

  const fetchMovies = () => {
    setLoading(true);
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5ZWFjYTc0ODAwN2UxNjg0NTY1YzYwNWE1NTgyYzkwMyIsIm5iZiI6MTc0MjEwODU0Ny43NjQsInN1YiI6IjY3ZDY3NzgzNDExZjkwZmVjZGYxODY4YiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.imCkYivJ8PiIeERqLvxPm3CJtQI6HnZuli_pmfww-Bw",
      },
    };

    fetch(
      `https://api.themoviedb.org/3/movie/popular?language=en-US&page=${page}`,
      options
    )
      .then((res) => res.json())
      .then((res) => {
        console.log(res);
        setMovieList(res.results);
      })
      .catch((err) => console.log("error:" + err));

    setLoading(false);
  };

  useEffect(() => {
    fetchMovies();
  }, [page]);

  if (loading) {
    return <h1>LOADING...</h1>;
  }

  return (
    <div className="movieList">
      {movieList.map((movie) => {
        return (
          <MovieCard
            movieTitle={movie.title}
            movieReleaseDate={movie.release_date}
            posterUrl={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
          />
        );
      })}
    </div>
  );
};

export default MovieList;

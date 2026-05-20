import "./App.css";
import MovieCard from "./Components/MovieCard";
import InputBox from "./Components/InputBox";
import { useEffect, useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [moviesList, setMoviesList] = useState([]);

  const fetchMovies = async () => {
    const response = await fetch(
      "http://www.omdbapi.com/?s=batman&apikey=60a76d2d",
    );
    const data = await response.json();
    setMoviesList(data.Search);
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // const movies = [
  //   {
  //     name: "The Dark Knight",
  //     year: "2008",
  //     rating: 9.0,
  //     posterSrc:
  //       "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  //   },

  //   {
  //     name: "Inception",
  //     year: "2010",
  //     rating: 8.8,
  //     posterSrc:
  //       "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
  //   },

  //   {
  //     name: "Interstellar",
  //     year: "2014",
  //     rating: 8.7,
  //     posterSrc:
  //       "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  //   },

  //   {
  //     name: "Fight Club",
  //     year: "1999",
  //     rating: 8.8,
  //     posterSrc:
  //       "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg",
  //   },

  //   {
  //     name: "Joker",
  //     year: "2019",
  //     rating: 8.4,
  //     posterSrc:
  //       "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  //   },

  //   {
  //     name: "Avengers: Endgame",
  //     year: "2019",
  //     rating: 8.4,
  //     posterSrc:
  //       "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
  //   },

  //   {
  //     name: "Spider-Man: No Way Home",
  //     year: "2021",
  //     rating: 8.2,
  //     posterSrc:
  //       "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
  //   },

  //   {
  //     name: "The Batman",
  //     year: "2022",
  //     rating: 7.8,
  //     posterSrc:
  //       "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
  //   },

  //   {
  //     name: "Dune",
  //     year: "2021",
  //     rating: 8.0,
  //     posterSrc:
  //       "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
  //   },

  //   {
  //     name: "Oppenheimer",
  //     year: "2023",
  //     rating: 8.5,
  //     posterSrc:
  //       "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
  //   },
  // ];

  const filteredMovies = moviesList.filter((movie) => {
    return movie.Title.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <>
      <h1>"Batman" Movies</h1>
      <InputBox search={search} setSearch={setSearch}></InputBox>
      <div className="movieContainer">
        {filteredMovies.map((movie) => {
          return (
            <MovieCard
              key={movie.imdbID}
              movie={{
                name: movie.Title,
                year: movie.Year,
                posterSrc: movie.Poster,
              }}
            ></MovieCard>
          );
        })}
      </div>
    </>
  );
}

export default App;

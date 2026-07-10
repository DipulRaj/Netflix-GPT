import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondryContainer = () => {
  const movies = useSelector((store) => store?.movies);
  return (
    <div className="p-3 bg-black">
      <div className="-mt-14 relative z-20 md:-mt-48">
        <MovieList title={"Now Playing"} movies={movies?.nowPlayingMovies} />
        <MovieList title={"Popular"} movies={movies?.popularMovies} />
        <MovieList title={"Horor"} movies={movies?.nowPlayingMovies} />
        <MovieList title={"Comedy"} movies={movies?.nowPlayingMovies} />
        <MovieList title={"Sci - FI"} movies={movies?.nowPlayingMovies} />
      </div>
    </div>
  );
};

export default SecondryContainer;

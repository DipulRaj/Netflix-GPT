import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondryContainer = () => {
  const movies = useSelector((store) => store?.movies);
  console.log("From Secondry");
  console.log(movies);
  return (
    <div className="p-3 bg-black">
      <div className="-mt-48 relative z-20">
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

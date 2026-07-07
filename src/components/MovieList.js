import MovieCard from "./MovieCard";

const MovieList = ({title, movies}) => {
  console.log("From MovieList");
  console.log(movies);
  return (
  movies && (
      <div>
        <h1 className="text-white text-3xl px-7 py-4">{title}</h1>
        <div className="flex overflow-x-scroll no-scrollbar">
          <div className="flex">
            {movies?.map((movie) => (
              <MovieCard key={movie?.id} posterPath={movie.poster_path} />
            ))}
          </div>
        </div>
      </div>
    )
  );
}

export default MovieList
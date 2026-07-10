import MovieCard from "./MovieCard";

const MovieList = ({title, movies}) => {
  return (
  movies && (
      <div>
        <h1 className="text-lg text-white px-7 py-4 md:text-3xl">{title}</h1>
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
import "./MovieGrid.css";
import MovieCard from "./MovieCard";

function MovieGrid({ movies }) {
  return (
    <section className="movie-grid">
      <h2>Movie Results</h2>

      <div className="movies">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))
        ) : (
          <p>Search for a movie to see results.</p>
        )}
      </div>
    </section>
  );
}

export default MovieGrid;
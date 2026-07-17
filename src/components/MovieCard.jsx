import "./MovieCard.css";
import { Link } from "react-router-dom";
import { addFavorite } from "../utils/favorites";

function MovieCard({ movie }) {
  const handleFavorite = (e) => {
    e.preventDefault(); // Prevent opening details page
    addFavorite(movie);
    alert("❤️ Added to Favorites!");
  };

  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="movie-card">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Image"
          }
          alt={movie.Title}
        />

        <div className="movie-info">
          <h3>{movie.Title}</h3>

          <p>📅 {movie.Year}</p>

          <button onClick={handleFavorite}>
            ❤️ Favorite
          </button>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
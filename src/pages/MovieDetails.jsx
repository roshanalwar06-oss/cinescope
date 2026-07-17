import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { getMovieDetails } from "../services/api";
import "./MovieDetails.css";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const data = await getMovieDetails(id);
      setMovie(data);
    };

    fetchMovie();
  }, [id]);

  if (!movie) {
    return (
      <>
        <Navbar />
        <h2 className="loading">Loading...</h2>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="movie-details">
        <div className="poster-section">
          <img src={movie.Poster} alt={movie.Title} />
        </div>

        <div className="details-section">
          <h1>{movie.Title}</h1>

          <p><strong>Year:</strong> {movie.Year}</p>

          <p><strong>Genre:</strong> {movie.Genre}</p>

          <p><strong>Runtime:</strong> {movie.Runtime}</p>

          <p><strong>IMDb Rating:</strong> ⭐ {movie.imdbRating}</p>

          <p><strong>Director:</strong> {movie.Director}</p>

          <p><strong>Actors:</strong> {movie.Actors}</p>

          <p><strong>Language:</strong> {movie.Language}</p>

          <p><strong>Country:</strong> {movie.Country}</p>

          <p><strong>Awards:</strong> {movie.Awards}</p>

          <p>
            <strong>Plot:</strong>
            <br />
            {movie.Plot}
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default MovieDetails;
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getFavorites, removeFavorite } from "../utils/favorites";
import "./Favorites.css";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const handleRemove = (id) => {
    removeFavorite(id);
    setFavorites(getFavorites());
  };

  return (
    <>
      <Navbar />

      <div className="favorites-page">
        <h1>❤️ My Favorites</h1>

        {favorites.length === 0 ? (
          <div className="empty-favorites">
            <h2>No Favorite Movies Yet!</h2>
            <p>Search for movies and add them to your favorites.</p>
          </div>
        ) : (
          <div className="favorites-grid">
            {favorites.map((movie) => (
              <div className="favorite-card" key={movie.imdbID}>
                <img src={movie.Poster} alt={movie.Title} />

                <div className="favorite-info">
                  <h3>{movie.Title}</h3>

                  <p>{movie.Year}</p>

                  <button onClick={() => handleRemove(movie.imdbID)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
       <Footer />
    </>
  );
}

export default Favorites;
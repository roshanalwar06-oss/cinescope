// Get all favorite movies
export const getFavorites = () => {
  const favorites = localStorage.getItem("favorites");
  return favorites ? JSON.parse(favorites) : [];
};

// Save a movie to favorites
export const addFavorite = (movie) => {
  const favorites = getFavorites();

  const exists = favorites.find(
    (fav) => fav.imdbID === movie.imdbID
  );

  if (!exists) {
    favorites.push(movie);
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }
};

// Remove a movie from favorites
export const removeFavorite = (id) => {
  const favorites = getFavorites().filter(
    (movie) => movie.imdbID !== id
  );

  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );
};

// Check if a movie is already a favorite
export const isFavorite = (id) => {
  return getFavorites().some(
    (movie) => movie.imdbID === id
  );
};
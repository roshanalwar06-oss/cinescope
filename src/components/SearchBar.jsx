import "./SearchBar.css";
import { useState } from "react";

function SearchBar({ onSearch }) {
  const [movie, setMovie] = useState("");

  const handleSearch = () => {
    if (movie.trim() !== "") {
      onSearch(movie);
    }
  };
  const handleKeyDown = (e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
};

  return (
    <section className="search-section">
      <h2>Search Movies</h2>

      <div className="search-box">
        <input
  type="text"
  placeholder="Search for a movie..."
  value={movie}
  onChange={(e) => setMovie(e.target.value)}
  onKeyDown={handleKeyDown}
/>

        <button onClick={handleSearch}>
          Search
        </button>
      </div>
    </section>
  );
}

export default SearchBar;
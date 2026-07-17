import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";
import Loader from "../components/Loader";
import { searchMovies } from "../services/api";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (movieName) => {
    setLoading(true);
    setSearched(true);

    const results = await searchMovies(movieName);

    console.log("Results:", results);

    setMovies(results);
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <Hero />
      <SearchBar onSearch={handleSearch} />

      {loading ? (
        <Loader />
      ) : movies.length > 0 ? (
        <MovieGrid movies={movies} />
      ) : searched ? (
        <div
          style={{
            textAlign: "center",
            color: "white",
            marginTop: "40px",
          }}
        >
          <h2>❌ No Movies Found</h2>
          <p>Try searching with another movie name.</p>
        </div>
      ) : null}
        <Footer />
    </>
  );
}

export default Home;
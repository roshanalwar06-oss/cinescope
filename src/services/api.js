import axios from "axios";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (movieName) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        s: movieName,
        apikey: API_KEY,
      },
    });

    if (response.data.Response === "False") {
      return [];
    }

    return response.data.Search;
  } catch (error) {
    console.error("Movie search failed:", error);
    return [];
  }
};

export const getMovieDetails = async (id) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        i: id,
        apikey: API_KEY,
      },
    });

    if (response.data.Response === "False") {
      return null;
    }

    return response.data;
  } catch (error) {
    console.error("Movie details failed:", error);
    return null;
  }
};
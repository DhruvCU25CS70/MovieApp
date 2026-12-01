import "./App.css";
import { useState } from "react";
const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchMovies(e) {
    e.preventDefault();
    const apiKey = "508585a2";
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm)}`;

    try {
      setLoading(true);
      setError("");
      const response = await fetch(url);
      if (!response.ok) throw new Error("Movie not found");

      const data = await response.json();
      if (data.Response === "False") {
        throw new Error(data.Error || "Movie not found");
      }
      setResults(data);
    } catch (err) {
      console.error("Error fetching movies:", err);
      setResults(null);
      setError(err.message || "Movie not found");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Movie Search App</h1>
      <form onSubmit={searchMovies}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for a movie..."
        />
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p role="alert">{error}</p>}
      <div className="movie-list">
        {results?.Search?.map((movie) => (
          <div className="movie" key={movie.imdbID}>
            <img src={movie.Poster} alt={movie.Title} />
            <h2>{movie.Title}</h2>
            <p>Year: {movie.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
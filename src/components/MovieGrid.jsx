import MovieCard from './MovieCard';

export default function MovieGrid({ movies, status, errorMsg }) {
  if (status === 'loading') {
    return (
      <div className="movie-grid">
        <p className="loading">Loading movies…</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="movie-grid">
        <p className="no-results">
          Error loading movies: {errorMsg}<br />
          Make sure your API key is correct.
        </p>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="movie-grid">
        <p className="no-results">No movies found.</p>
      </div>
    );
  }

  return (
    <div className="movie-grid">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
const IMG_BASE = 'https://image.tmdb.org/t/p/w500';

export default function MovieCard({ movie }) {
  const posterSrc   = movie.poster_path
    ? `${IMG_BASE}${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';
  const releaseDate = movie.release_date || 'N/A';
  const rating      = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
  const title       = movie.title || 'Untitled';

  return (
    <div className="movie-card">
      <img src={posterSrc} alt={title} loading="lazy" />
      <div className="movie-info">
        <h3>{title}</h3>
        <p>Release Date: {releaseDate}</p>
        <p>Rating: {rating}</p>
      </div>
    </div>
  );
}
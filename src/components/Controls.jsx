export default function Controls({ onSearchChange, onSortChange }) {
  return (
    <div className="controls">
      <input
        type="text"
        id="searchInput"
        placeholder="Search for a movie..."
        onChange={e => onSearchChange(e.target.value)}
      />
      <select id="sortSelect" onChange={e => onSortChange(e.target.value)}>
        <option value="">Sort By</option>
        <option value="release_asc">Release Date (Asc)</option>
        <option value="release_desc">Release Date (Desc)</option>
        <option value="rating_asc">Rating (Asc)</option>
        <option value="rating_desc">Rating (Desc)</option>
      </select>
    </div>
  );
}
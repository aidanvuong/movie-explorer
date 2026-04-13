export default function Pagination({ currentPage, totalPages, onPrev, onNext }) {
  return (
    <div className="pagination">
      <button onClick={onPrev} disabled={currentPage <= 1}>Previous</button>
      <span id="pageInfo">Page {currentPage} of {totalPages}</span>
      <button onClick={onNext} disabled={currentPage >= totalPages}>Next</button>
    </div>
  );
}
import { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Controls from './components/Controls';
import MovieGrid from './components/MovieGrid';
import Pagination from './components/Pagination';

const API_KEY  = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

function getTMDBSortParam(option) {
  switch (option) {
    case 'release_asc':  return 'primary_release_date.asc';
    case 'release_desc': return 'primary_release_date.desc';
    case 'rating_asc':   return 'vote_average.asc';
    case 'rating_desc':  return 'vote_average.desc';
    default:             return 'popularity.desc';
  }
}

function sortMovies(movies, option) {
  const sorted = [...movies];
  switch (option) {
    case 'release_asc':
      return sorted.sort((a, b) => (a.release_date || '').localeCompare(b.release_date || ''));
    case 'release_desc':
      return sorted.sort((a, b) => (b.release_date || '').localeCompare(a.release_date || ''));
    case 'rating_asc':
      return sorted.sort((a, b) => a.vote_average - b.vote_average);
    case 'rating_desc':
      return sorted.sort((a, b) => b.vote_average - a.vote_average);
    default:
      return sorted;
  }
}

export default function App() {
  const [movies, setMovies]         = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('');
  const [status, setStatus]         = useState('loading'); // 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg]     = useState('');
  const searchTimeout = useRef(null);

  useEffect(() => {
    loadMovies(currentPage, searchQuery, sortOption);
  }, [currentPage, sortOption]);

  async function loadMovies(page, query, sort) {
    setStatus('loading');
    try {
      let data;
      if (query.trim() !== '') {
        const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query.trim())}&page=${page}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`TMDB error: ${res.status}`);
        data = await res.json();
        data.results = sortMovies(data.results, sort);
      } else {
        const sortParam = getTMDBSortParam(sort);
        const url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=en-US&page=${page}&sort_by=${sortParam}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`TMDB error: ${res.status}`);
        data = await res.json();
      }
      setMovies(data.results);
      setTotalPages(Math.min(data.total_pages, 500));
      setStatus('success');
    } catch (err) {
      setErrorMsg(err.message);
      setStatus('error');
    }
  }

  function handleSearchChange(value) {
    clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      setSearchQuery(value);
      setCurrentPage(1);
      loadMovies(1, value, sortOption);
    }, 400);
  }

  function handleSortChange(value) {
    setSortOption(value);
    setCurrentPage(1);
  }

  function handlePrev() {
    if (currentPage > 1) {
      setCurrentPage(p => p - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleNext() {
    if (currentPage < totalPages) {
      setCurrentPage(p => p + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <>
      <Header />
      <Controls onSearchChange={handleSearchChange} onSortChange={handleSortChange} />
      <MovieGrid movies={movies} status={status} errorMsg={errorMsg} />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </>
  );
}
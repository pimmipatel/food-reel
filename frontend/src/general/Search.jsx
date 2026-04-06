import React, { useState } from 'react';
import axios from 'axios';
import ReelFeed from './ReelFeed';
import '../styles/search.css';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }

    try {
      setLoading(true);
      setSearched(true);
      const response = await axios.get('http://localhost:3000/api/food/search', {
        params: { q: query },
        withCredentials: true,
      });
      setResults(response.data.foodItems || []);
    } catch (err) {
      console.error('Search failed:', err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (item) => {
    try {
      await axios.post(
        'http://localhost:3000/api/food/like',
        { foodId: item._id },
        { withCredentials: true },
      );
      setResults(
        results.map((i) =>
          i._id === item._id
            ? { ...i, likeCount: (i.likeCount || 0) + 1 }
            : i,
        ),
      );
    } catch (err) {
      console.error('Failed to like:', err);
    }
  };

  const handleSave = async (item) => {
    try {
      await axios.post(
        'http://localhost:3000/api/food/save',
        { foodId: item._id },
        { withCredentials: true },
      );
      setResults(
        results.map((i) =>
          i._id === item._id
            ? { ...i, savesCount: (i.savesCount || 0) + 1 }
            : i,
        ),
      );
    } catch (err) {
      console.error('Failed to save:', err);
    }
  };

  return (
    <div className="search-page">
      <div className="search-header">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search foods, partners..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
            autoFocus
          />
          <button type="submit" className="search-btn" disabled={loading}>
            {loading ? '...' : '🔍'}
          </button>
        </form>
      </div>

      {searched ? (
        <ReelFeed
          items={results}
          onLike={handleLike}
          onSave={handleSave}
          emptyMessage={
            loading ? 'Searching...' : 'No results found. Try another search.'
          }
        />
      ) : (
        <div className="search-empty">
          <p>Start searching to find your favorite foods!</p>
        </div>
      )}
    </div>
  );
};

export default Search;

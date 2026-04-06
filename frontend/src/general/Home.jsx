import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReelFeed from './ReelFeed';
import '../styles/reel.css';

const Home = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadFoodItems();
  }, []);

  const loadFoodItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get('http://localhost:3000/api/food/all', {
        withCredentials: true,
      });
      setItems(response.data.foodItems || []);
    } catch (err) {
      console.error('Failed to load food items:', err);
      setError('Failed to load videos. Please try again later.');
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
      // Update local state
      setItems(
        items.map((i) =>
          i._id === item._id ? { ...i, likeCount: (i.likeCount || 0) + 1 } : i,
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
      // Update local state
      setItems(
        items.map((i) =>
          i._id === item._id
            ? { ...i, savesCount: (i.savesCount || 0) + 1 }
            : i,
        ),
      );
    } catch (err) {
      console.error('Failed to save:', err);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p>Loading videos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={loadFoodItems} className="retry-btn">
          Retry
        </button>
      </div>
    );
  }

  return (
    <ReelFeed
      items={items}
      onLike={handleLike}
      onSave={handleSave}
      emptyMessage="No videos available. Check back soon!"
    />
  );
};

export default Home;

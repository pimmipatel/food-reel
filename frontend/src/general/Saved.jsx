import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReelFeed from './ReelFeed';
import '../styles/reel.css';

const Saved = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadSavedFoods();
  }, []);

  const loadSavedFoods = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get('http://localhost:3000/api/food/saved', {
        withCredentials: true,
      });

      // Extract valid food items from savedFoods array
      const foodItems = response.data.savedFoods
        ? response.data.savedFoods
            .filter((save) => save && save.food)
            .map((save) => save.food)
        : [];
      setItems(foodItems);
    } catch (err) {
      console.error('Failed to load saved foods:', err);
      setError('Failed to load saved videos. Please try again later.');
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
      // Remove from saved list on unsave
      setItems(items.filter((i) => i._id !== item._id));
    } catch (err) {
      console.error('Failed to unsave:', err);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p>Loading saved videos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={loadSavedFoods} className="retry-btn">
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
      emptyMessage="No saved videos yet. Save your favorite reels!"
    />
  );
};

export default Saved;

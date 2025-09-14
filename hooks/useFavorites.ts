import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'freeStreamTvFavorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      return storedFavorites ? JSON.parse(storedFavorites) : [];
    } catch (error) {
      console.error("Failed to load favorites from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error("Failed to save favorites to localStorage", error);
    }
  }, [favorites]);

  const toggleFavorite = useCallback((channelId: string) => {
    setFavorites(prevFavorites =>
      prevFavorites.includes(channelId)
        ? prevFavorites.filter(id => id !== channelId)
        : [...prevFavorites, channelId]
    );
  }, []);

  return { favorites, toggleFavorite };
};

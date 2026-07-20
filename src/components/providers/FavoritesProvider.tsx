'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Tour } from '@/types';

interface FavoritesContextType {
  favorites: Tour[];
  favoritesDrawerOpen: boolean;
  setFavoritesDrawerOpen: (open: boolean) => void;
  toggleFavorite: (tour: Tour) => void;
  isFavorite: (tourId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Tour[]>([]);
  const [favoritesDrawerOpen, setFavoritesDrawerOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedFavs = localStorage.getItem('northbound_favs');
      if (savedFavs) {
        try {
          setFavorites(JSON.parse(savedFavs));
        } catch (err) {
          console.error('Failed to parse saved favorites:', err);
        }
      }
    }
  }, []);

  const toggleFavorite = (tour: Tour) => {
    const already = favorites.some(f => f.id === tour.id);
    let updated: Tour[] = [];
    if (already) {
      updated = favorites.filter(f => f.id !== tour.id);
    } else {
      updated = [...favorites, tour];
    }
    setFavorites(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('northbound_favs', JSON.stringify(updated));
    }
  };

  const isFavorite = (tourId: string) => favorites.some(f => f.id === tourId);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        favoritesDrawerOpen,
        setFavoritesDrawerOpen,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}

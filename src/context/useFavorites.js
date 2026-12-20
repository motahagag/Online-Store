import { useContext } from 'react';
import { FavoritesContext } from './favoritesContextObject';

export const useFavorites = () => useContext(FavoritesContext);

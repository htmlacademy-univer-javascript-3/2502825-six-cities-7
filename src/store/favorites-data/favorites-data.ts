import {createSlice} from '@reduxjs/toolkit';
import {NameSpace} from '../../const';
import {OfferPreview} from '../../types/offer';
import {changeFavoriteStatusAction, fetchFavoritesAction, logoutAction} from '../api-actions';

type FavoritesData = {
  favorites: OfferPreview[];
  isFavoritesLoading: boolean;
};

const initialState: FavoritesData = {
  favorites: [],
  isFavoritesLoading: false,
};

const clearFavorites = (state: FavoritesData) => {
  state.favorites = [];
};

export const favoritesData = createSlice({
  name: NameSpace.Favorites,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchFavoritesAction.pending, (state) => {
        state.isFavoritesLoading = true;
      })
      .addCase(fetchFavoritesAction.fulfilled, (state, action) => {
        state.favorites = action.payload;
        state.isFavoritesLoading = false;
      })
      .addCase(fetchFavoritesAction.rejected, (state) => {
        state.isFavoritesLoading = false;
      })
      .addCase(changeFavoriteStatusAction.fulfilled, (state, action) => {
        const offer = action.payload;
        state.favorites = state.favorites.filter(({id}) => id !== offer.id);

        if (offer.isFavorite) {
          state.favorites.push(offer);
        }
      })
      .addCase(logoutAction.fulfilled, clearFavorites)
      .addCase(logoutAction.rejected, clearFavorites);
  },
});

import {createSlice, isAnyOf} from '@reduxjs/toolkit';
import {NameSpace} from '../../const';
import {OfferPreview} from '../../types';
import {changeFavoriteStatusAction, fetchFavoritesAction, logoutAction} from '../api-actions';

type FavoritesData = {
  favorites: OfferPreview[];
  isFavoritesLoading: boolean;
  hasFavoritesError: boolean;
};

const initialState: FavoritesData = {
  favorites: [],
  isFavoritesLoading: false,
  hasFavoritesError: false,
};

export const favoritesData = createSlice({
  name: NameSpace.Favorites,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchFavoritesAction.pending, (state) => {
        state.isFavoritesLoading = true;
        state.hasFavoritesError = false;
      })
      .addCase(fetchFavoritesAction.fulfilled, (state, action) => {
        state.favorites = action.payload;
        state.isFavoritesLoading = false;
      })
      .addCase(fetchFavoritesAction.rejected, (state) => {
        state.isFavoritesLoading = false;
        state.hasFavoritesError = true;
      })
      .addCase(changeFavoriteStatusAction.fulfilled, (state, action) => {
        const offer = action.payload;
        state.favorites = state.favorites.filter(({id}) => id !== offer.id);

        if (offer.isFavorite) {
          state.favorites.push(offer);
        }
      })
      .addMatcher(isAnyOf(logoutAction.fulfilled, logoutAction.rejected), (state) => {
        state.favorites = [];
      });
  },
});

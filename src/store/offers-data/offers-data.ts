import {createSlice} from '@reduxjs/toolkit';
import {NameSpace} from '../../const';
import {OfferPreview} from '../../types/offer';
import {
  changeFavoriteStatusAction,
  fetchFavoritesAction,
  fetchOffersAction,
  logoutAction,
} from '../api-actions';

type OffersData = {
  offers: OfferPreview[];
  isOffersLoading: boolean;
};

const initialState: OffersData = {
  offers: [],
  isOffersLoading: false,
};

const resetFavorites = (state: OffersData) => {
  state.offers.forEach((offer) => {
    offer.isFavorite = false;
  });
};

export const offersData = createSlice({
  name: NameSpace.Offers,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchOffersAction.pending, (state) => {
        state.isOffersLoading = true;
      })
      .addCase(fetchOffersAction.fulfilled, (state, action) => {
        state.offers = action.payload;
        state.isOffersLoading = false;
      })
      .addCase(fetchOffersAction.rejected, (state) => {
        state.isOffersLoading = false;
      })
      .addCase(fetchFavoritesAction.fulfilled, (state, action) => {
        const favoriteIds = new Set(action.payload.map(({id}) => id));
        state.offers.forEach((offer) => {
          offer.isFavorite = favoriteIds.has(offer.id);
        });
      })
      .addCase(changeFavoriteStatusAction.fulfilled, (state, action) => {
        const offer = state.offers.find(({id}) => id === action.payload.id);

        if (offer) {
          offer.isFavorite = action.payload.isFavorite;
        }
      })
      .addCase(logoutAction.fulfilled, resetFavorites)
      .addCase(logoutAction.rejected, resetFavorites);
  },
});

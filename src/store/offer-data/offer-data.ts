import {createSlice} from '@reduxjs/toolkit';
import {NameSpace} from '../../const';
import {Offer, OfferPreview} from '../../types/offer';
import {Review} from '../../types/review';
import {
  changeFavoriteStatusAction,
  fetchNearbyOffersAction,
  fetchOfferAction,
  fetchReviewsAction,
  postReviewAction,
} from '../api-actions';

type OfferData = {
  offer: Offer | null;
  isOfferLoading: boolean;
  isOfferNotFound: boolean;
  nearbyOffers: OfferPreview[];
  reviews: Review[];
};

const initialState: OfferData = {
  offer: null,
  isOfferLoading: false,
  isOfferNotFound: false,
  nearbyOffers: [],
  reviews: [],
};

export const offerData = createSlice({
  name: NameSpace.Offer,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchOfferAction.pending, (state) => {
        state.offer = null;
        state.isOfferLoading = true;
        state.isOfferNotFound = false;
      })
      .addCase(fetchOfferAction.fulfilled, (state, action) => {
        state.offer = action.payload;
        state.isOfferLoading = false;
        state.isOfferNotFound = action.payload === null;
      })
      .addCase(fetchOfferAction.rejected, (state) => {
        state.isOfferLoading = false;
      })
      .addCase(fetchNearbyOffersAction.pending, (state) => {
        state.nearbyOffers = [];
      })
      .addCase(fetchNearbyOffersAction.fulfilled, (state, action) => {
        state.nearbyOffers = action.payload;
      })
      .addCase(fetchReviewsAction.pending, (state) => {
        state.reviews = [];
      })
      .addCase(fetchReviewsAction.fulfilled, (state, action) => {
        state.reviews = action.payload;
      })
      .addCase(postReviewAction.fulfilled, (state, action) => {
        state.reviews.push(action.payload);
      })
      .addCase(changeFavoriteStatusAction.fulfilled, (state, action) => {
        const {id, isFavorite} = action.payload;

        if (state.offer?.id === id) {
          state.offer.isFavorite = isFavorite;
        }

        const nearbyOffer = state.nearbyOffers.find((offer) => offer.id === id);

        if (nearbyOffer) {
          nearbyOffer.isFavorite = isFavorite;
        }
      });
  },
});

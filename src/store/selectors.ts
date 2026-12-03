import {createSelector} from '@reduxjs/toolkit';
import {MAX_NEARBY_COUNT, NameSpace} from '../const';
import {OfferPreview} from '../types/offer';
import {State} from '../types/state';

export const selectCity = (state: State) => state[NameSpace.App].city;

export const selectOffers = (state: State) => state[NameSpace.Offers].offers;

export const selectIsOffersLoading = (state: State) => state[NameSpace.Offers].isOffersLoading;

export const selectOffer = (state: State) => state[NameSpace.Offer].offer;

export const selectIsOfferLoading = (state: State) => state[NameSpace.Offer].isOfferLoading;

export const selectIsOfferNotFound = (state: State) => state[NameSpace.Offer].isOfferNotFound;

export const selectNearbyOffers = (state: State) => state[NameSpace.Offer].nearbyOffers;

export const selectReviews = (state: State) => state[NameSpace.Offer].reviews;

export const selectAuthorizationStatus = (state: State) => state[NameSpace.User].authorizationStatus;

export const selectUser = (state: State) => state[NameSpace.User].user;

export const selectFavoriteOffers = (state: State) => state[NameSpace.Favorites].favorites;

export const selectIsFavoritesLoading = (state: State) => state[NameSpace.Favorites].isFavoritesLoading;

export const selectFavoriteOffersByCity = createSelector(
  [selectFavoriteOffers],
  (offers) => offers.reduce<Record<string, OfferPreview[]>>((acc, offer) => {
    (acc[offer.city.name] ??= []).push(offer);
    return acc;
  }, {})
);

export const selectFavoriteCount = (state: State) => selectFavoriteOffers(state).length;

export const selectShownNearbyOffers = createSelector(
  [selectNearbyOffers],
  (nearbyOffers) => nearbyOffers.slice(0, MAX_NEARBY_COUNT)
);

export const selectOfferMapPoints = createSelector(
  [selectShownNearbyOffers, selectOffer],
  (nearbyOffers, offer) => (offer ? [...nearbyOffers, offer] : nearbyOffers)
);

export const selectCityOffers = createSelector(
  [selectOffers, selectCity],
  (offers, city) => offers.filter((offer) => offer.city.name === city)
);

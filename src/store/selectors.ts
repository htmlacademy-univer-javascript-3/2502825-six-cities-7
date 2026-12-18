import {createSelector} from '@reduxjs/toolkit';
import {DisplayLimit, NameSpace} from '../const';
import {OffersByCity, State} from '../types';

export const selectCity = (state: State) => state[NameSpace.App].city;

const selectOffers = (state: State) => state[NameSpace.Offers].offers;

export const selectIsOffersLoading = (state: State) => state[NameSpace.Offers].isOffersLoading;

export const selectHasOffersError = (state: State) => state[NameSpace.Offers].hasOffersError;

export const selectOffer = (state: State) => state[NameSpace.Offer].offer;

export const selectIsOfferLoading = (state: State) => state[NameSpace.Offer].isOfferLoading;

export const selectIsOfferNotFound = (state: State) => state[NameSpace.Offer].isOfferNotFound;

export const selectHasOfferError = (state: State) => state[NameSpace.Offer].hasOfferError;

const selectNearbyOffers = (state: State) => state[NameSpace.Offer].nearbyOffers;

export const selectReviews = (state: State) => state[NameSpace.Offer].reviews;

export const selectAuthorizationStatus = (state: State) => state[NameSpace.User].authorizationStatus;

export const selectUser = (state: State) => state[NameSpace.User].user;

const selectFavoriteOffers = (state: State) => state[NameSpace.Favorites].favorites;

export const selectIsFavoritesLoading = (state: State) => state[NameSpace.Favorites].isFavoritesLoading;

export const selectHasFavoritesError = (state: State) => state[NameSpace.Favorites].hasFavoritesError;

export const selectFavoriteOffersByCity = createSelector(
  [selectFavoriteOffers],
  (offers) => offers.reduce<OffersByCity>((offersByCity, offer) => {
    (offersByCity[offer.city.name] ??= []).push(offer);
    return offersByCity;
  }, {})
);

export const selectFavoriteCount = (state: State) => selectFavoriteOffers(state).length;

export const selectShownNearbyOffers = createSelector(
  [selectNearbyOffers],
  (nearbyOffers) => nearbyOffers.slice(0, DisplayLimit.NearbyOffers)
);

export const selectOfferMapPoints = createSelector(
  [selectShownNearbyOffers, selectOffer],
  (nearbyOffers, offer) => (offer ? [...nearbyOffers, offer] : nearbyOffers)
);

export const selectCityOffers = createSelector(
  [selectOffers, selectCity],
  (offers, city) => offers.filter((offer) => offer.city.name === city)
);

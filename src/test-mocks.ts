import {Action} from '@reduxjs/toolkit';
import {ThunkDispatch} from 'redux-thunk';
import {address, datatype, image, internet, lorem, name} from 'faker';
import {AuthorizationStatus, CITIES, DEFAULT_CITY, MAX_RATING, NameSpace} from './const';
import {createAPI} from './services';
import {Host, Location, Offer, OfferPreview, Review, State, AuthInfo} from './types';

const [FIRST_CITY] = CITIES;

const FakeValueRange = {
  Zoom: {min: 8, max: 16},
  Price: {min: 50, max: 1000},
  Rating: {min: 1, max: MAX_RATING},
  Bedrooms: {min: 1, max: 5},
  Adults: {min: 1, max: 6},
} as const;

export type AppThunkDispatch = ThunkDispatch<State, ReturnType<typeof createAPI>, Action>;

export const extractActionsTypes = (actions: Action<string>[]) => actions.map(({type}) => type);

const makeFakeLocation = (): Location => ({
  latitude: Number(address.latitude()),
  longitude: Number(address.longitude()),
  zoom: datatype.number(FakeValueRange.Zoom),
});

const makeFakeImageUrl = () => `${image.imageUrl()}?id=${datatype.uuid()}`;

const makeFakeHost = (): Host => ({
  name: name.firstName(),
  avatarUrl: internet.avatar(),
  isPro: datatype.boolean(),
});

export const makeFakeOfferPreview = (): OfferPreview => ({
  id: datatype.uuid(),
  title: lorem.sentence(),
  type: 'apartment',
  price: datatype.number(FakeValueRange.Price),
  city: {...FIRST_CITY, location: {...FIRST_CITY.location}},
  location: makeFakeLocation(),
  isFavorite: false,
  isPremium: datatype.boolean(),
  rating: datatype.number(FakeValueRange.Rating),
  previewImage: makeFakeImageUrl(),
});

export const makeFakeOffer = (): Offer => {
  const {previewImage, ...offer} = makeFakeOfferPreview();

  return {
    ...offer,
    description: lorem.paragraph(),
    bedrooms: datatype.number(FakeValueRange.Bedrooms),
    goods: [lorem.word(), lorem.word()],
    host: makeFakeHost(),
    images: [previewImage, makeFakeImageUrl()],
    maxAdults: datatype.number(FakeValueRange.Adults),
  };
};

export const makeFakeReview = (): Review => ({
  id: datatype.uuid(),
  date: datatype.datetime().toISOString(),
  user: makeFakeHost(),
  comment: lorem.sentence(),
  rating: datatype.number(FakeValueRange.Rating),
});

export const makeFakeAuthInfo = (): AuthInfo => ({
  name: name.firstName(),
  avatarUrl: internet.avatar(),
  isPro: datatype.boolean(),
  email: internet.email(),
  token: datatype.uuid(),
});

export const makeFakeStore = (initialState?: Partial<State>): State => ({
  [NameSpace.App]: {city: DEFAULT_CITY},
  [NameSpace.Offers]: {offers: [], isOffersLoading: false, hasOffersError: false},
  [NameSpace.Offer]: {
    offer: null,
    isOfferLoading: false,
    isOfferNotFound: false,
    hasOfferError: false,
    nearbyOffers: [],
    reviews: [],
  },
  [NameSpace.Favorites]: {favorites: [], isFavoritesLoading: false, hasFavoritesError: false},
  [NameSpace.User]: {authorizationStatus: AuthorizationStatus.NoAuth, user: null},
  ...initialState ?? {},
});

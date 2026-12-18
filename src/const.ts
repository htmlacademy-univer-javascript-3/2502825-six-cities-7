export const AppRoute = {
  Main: '/',
  Login: '/login',
  Favorites: '/favorites',
  Offer: '/offer/:id',
  NotFound: '*',
} as const;

export const APIRoute = {
  Offers: '/offers',
  Comments: '/comments',
  Favorite: '/favorite',
  Login: '/login',
  Logout: '/logout',
} as const;

export const NameSpace = {
  App: 'app',
  Offers: 'offers',
  Offer: 'offer',
  Favorites: 'favorites',
  User: 'user',
} as const;

export const AuthorizationStatus = {
  Auth: 'AUTH',
  NoAuth: 'NO_AUTH',
  Unknown: 'UNKNOWN',
} as const;

export type AuthorizationStatus = typeof AuthorizationStatus[keyof typeof AuthorizationStatus];

export const RATING_OPTIONS = [
  {value: 5, title: 'perfect'},
  {value: 4, title: 'good'},
  {value: 3, title: 'not bad'},
  {value: 2, title: 'badly'},
  {value: 1, title: 'terribly'},
] as const;

export const MAX_RATING = 5;

export const DisplayLimit = {
  Reviews: 10,
  NearbyOffers: 3,
  Images: 6,
} as const;

export const MarkerUrl = {
  Default: 'img/pin.svg',
  Active: 'img/pin-active.svg',
} as const;

export const CommentLength = {
  Min: 50,
  Max: 300,
} as const;

const CITY_ZOOM = 13;

export const CITIES = [
  {name: 'Paris', location: {latitude: 48.85661, longitude: 2.351499, zoom: CITY_ZOOM}},
  {name: 'Cologne', location: {latitude: 50.938361, longitude: 6.959974, zoom: CITY_ZOOM}},
  {name: 'Brussels', location: {latitude: 50.846557, longitude: 4.351697, zoom: CITY_ZOOM}},
  {name: 'Amsterdam', location: {latitude: 52.37454, longitude: 4.897976, zoom: CITY_ZOOM}},
  {name: 'Hamburg', location: {latitude: 53.550341, longitude: 10.000654, zoom: CITY_ZOOM}},
  {name: 'Dusseldorf', location: {latitude: 51.225402, longitude: 6.776314, zoom: CITY_ZOOM}},
] as const;

export type CityName = typeof CITIES[number]['name'];

export const DEFAULT_CITY: CityName = 'Paris';

export const SortType = {
  Popular: 'Popular',
  PriceLowToHigh: 'Price: low to high',
  PriceHighToLow: 'Price: high to low',
  TopRated: 'Top rated first',
} as const;

export type SortType = typeof SortType[keyof typeof SortType];

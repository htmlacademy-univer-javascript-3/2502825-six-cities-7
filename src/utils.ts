import {CITIES, CityName, MAX_RATING, SortType} from './const';
import {City, OfferPreview} from './types';

const FULL_WIDTH_PERCENT = 100;

export function getRandomCity(): CityName {
  return CITIES[Math.floor(Math.random() * CITIES.length)].name;
}

export function getCityByName(cityName: CityName): City {
  const [firstCity] = CITIES;
  return CITIES.find(({name}) => name === cityName) ?? firstCity;
}

export function getRatingWidth(rating: number): string {
  return `${Math.round(rating) * FULL_WIDTH_PERCENT / MAX_RATING}%`;
}

export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function pluralize(count: number, word: string): string {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}

export function sortOffers(offers: OfferPreview[], sortType: SortType): OfferPreview[] {
  switch (sortType) {
    case SortType.PriceLowToHigh:
      return [...offers].sort((firstOffer, secondOffer) => firstOffer.price - secondOffer.price);
    case SortType.PriceHighToLow:
      return [...offers].sort((firstOffer, secondOffer) => secondOffer.price - firstOffer.price);
    case SortType.TopRated:
      return [...offers].sort((firstOffer, secondOffer) => secondOffer.rating - firstOffer.rating);
    default:
      return offers;
  }
}

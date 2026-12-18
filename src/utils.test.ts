import {CITIES, SortType} from './const';
import {makeFakeOfferPreview} from './test-mocks';
import {capitalize, getCityByName, getRandomCity, getRatingWidth, pluralize, sortOffers} from './utils';

describe('Utils', () => {
  describe('getRandomCity', () => {
    it('should return one of the cities', () => {
      const cityNames = CITIES.map(({name}) => name);

      expect(cityNames).toContain(getRandomCity());
    });
  });

  describe('getCityByName', () => {
    it('should return city with location by its name', () => {
      const city = getCityByName('Hamburg');

      expect(city.name).toBe('Hamburg');
      expect(city.location).toEqual(CITIES.find(({name}) => name === 'Hamburg')?.location);
    });
  });

  describe('getRatingWidth', () => {
    it('should return width in percent for rounded rating', () => {
      expect(getRatingWidth(4)).toBe('80%');
      expect(getRatingWidth(3.6)).toBe('80%');
      expect(getRatingWidth(5)).toBe('100%');
      expect(getRatingWidth(0)).toBe('0%');
    });
  });

  describe('capitalize', () => {
    it('should make first letter uppercase', () => {
      expect(capitalize('apartment')).toBe('Apartment');
    });

    it('should return empty string for empty value', () => {
      expect(capitalize('')).toBe('');
    });
  });

  describe('pluralize', () => {
    it('should keep word as is for one item', () => {
      expect(pluralize(1, 'place')).toBe('1 place');
    });

    it('should add "s" for other counts', () => {
      expect(pluralize(0, 'place')).toBe('0 places');
      expect(pluralize(3, 'Bedroom')).toBe('3 Bedrooms');
    });
  });

  describe('sortOffers', () => {
    const cheapOffer = {...makeFakeOfferPreview(), price: 100, rating: 3};
    const expensiveOffer = {...makeFakeOfferPreview(), price: 300, rating: 4};
    const middleOffer = {...makeFakeOfferPreview(), price: 200, rating: 5};
    const offers = [cheapOffer, expensiveOffer, middleOffer];

    it('should keep original order for popular sort', () => {
      expect(sortOffers(offers, SortType.Popular)).toEqual(offers);
    });

    it('should sort by price from low to high', () => {
      expect(sortOffers(offers, SortType.PriceLowToHigh)).toEqual([cheapOffer, middleOffer, expensiveOffer]);
    });

    it('should sort by price from high to low', () => {
      expect(sortOffers(offers, SortType.PriceHighToLow)).toEqual([expensiveOffer, middleOffer, cheapOffer]);
    });

    it('should sort by rating from high to low', () => {
      expect(sortOffers(offers, SortType.TopRated)).toEqual([middleOffer, expensiveOffer, cheapOffer]);
    });

    it('should not mutate original array', () => {
      sortOffers(offers, SortType.PriceHighToLow);

      expect(offers).toEqual([cheapOffer, expensiveOffer, middleOffer]);
    });
  });
});

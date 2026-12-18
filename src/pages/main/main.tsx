import {useCallback, useMemo, useState} from 'react';
import {CITIES, CityName, SortType} from '../../const';
import OffersList from '../../components/offers-list/offers-list';
import Map from '../../components/map/map';
import CitiesList from '../../components/cities-list/cities-list';
import MainEmpty from '../../components/main-empty/main-empty';
import SortOptions from '../../components/sort-options/sort-options';
import Header from '../../components/header/header';
import ServerError from '../../components/server-error/server-error';
import {useAppDispatch, useAppSelector} from '../../hooks';
import {fetchOffersAction} from '../../store/api-actions';
import {changeCity} from '../../store/app-process/app-process';
import {selectCity, selectCityOffers, selectHasOffersError} from '../../store/selectors';
import {getCityByName, pluralize, sortOffers} from '../../utils';
import {ActiveOfferId} from '../../types';

const CITY_NAMES = CITIES.map(({name}) => name);

function MainPage(): JSX.Element {
  const dispatch = useAppDispatch();
  const activeCity = useAppSelector(selectCity);
  const offers = useAppSelector(selectCityOffers);
  const hasOffersError = useAppSelector(selectHasOffersError);
  const [activeSort, setActiveSort] = useState<SortType>(SortType.Popular);
  const [activeOfferId, setActiveOfferId] = useState<ActiveOfferId>(null);
  const sortedOffers = useMemo(() => sortOffers(offers, activeSort), [offers, activeSort]);
  const handleCityClick = useCallback(
    (cityName: CityName) => dispatch(changeCity(cityName)),
    [dispatch]
  );
  const handleSortChange = useCallback((sortType: SortType) => {
    setActiveSort(sortType);
  }, []);
  const handleActiveOfferChange = useCallback((offerId: ActiveOfferId) => {
    setActiveOfferId(offerId);
  }, []);
  const handleRetryClick = useCallback(() => {
    dispatch(fetchOffersAction());
  }, [dispatch]);
  const city = getCityByName(activeCity);
  const isEmpty = offers.length === 0;

  if (hasOffersError) {
    return <ServerError onRetry={handleRetryClick} />;
  }

  return (
    <div className="page page--gray page--main">
      <Header isLogoActive />

      <main className={`page__main page__main--index${isEmpty ? ' page__main--index-empty' : ''}`}>
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <section className="locations container">
            <CitiesList cities={CITY_NAMES} activeCity={activeCity} onCityClick={handleCityClick} />
          </section>
        </div>
        <div className="cities">
          {isEmpty ? (
            <MainEmpty cityName={activeCity} />
          ) : (
            <div className="cities__places-container container">
              <section className="cities__places places">
                <h2 className="visually-hidden">Places</h2>
                <b className="places__found">{pluralize(offers.length, 'place')} to stay in {activeCity}</b>
                <SortOptions activeSort={activeSort} onSortChange={handleSortChange} />
                <OffersList offers={sortedOffers} onActiveOfferChange={handleActiveOfferChange} />
              </section>
              <div className="cities__right-section">
                <Map className="cities__map" city={city} offers={offers} activeOfferId={activeOfferId} />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default MainPage;

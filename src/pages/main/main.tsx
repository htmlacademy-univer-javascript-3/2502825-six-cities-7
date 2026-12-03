import {useCallback, useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {AppRoute, CITIES, CityName, SortType} from '../../const';
import OffersList from '../../components/offers-list/offers-list';
import Map from '../../components/map/map';
import CitiesList from '../../components/cities-list/cities-list';
import MainEmpty from '../../components/main-empty/main-empty';
import SortOptions from '../../components/sort-options/sort-options';
import HeaderNav from '../../components/header-nav/header-nav';
import {useAppDispatch, useAppSelector} from '../../hooks';
import {changeCity} from '../../store/app-process/app-process';
import {selectCity, selectCityOffers} from '../../store/selectors';
import {sortOffers} from '../../utils';
import {OfferPreview} from '../../types/offer';

const cityNames = CITIES.map(({name}) => name);

function MainPage(): JSX.Element {
  const dispatch = useAppDispatch();
  const activeCity = useAppSelector(selectCity);
  const offers = useAppSelector(selectCityOffers);
  const [activeSort, setActiveSort] = useState<SortType>(SortType.Popular);
  const [activeOfferId, setActiveOfferId] = useState<OfferPreview['id'] | null>(null);
  const sortedOffers = useMemo(() => sortOffers(offers, activeSort), [offers, activeSort]);
  const handleCityClick = useCallback(
    (cityName: CityName) => dispatch(changeCity(cityName)),
    [dispatch]
  );
  const city = CITIES.find(({name}) => name === activeCity) ?? CITIES[0];
  const isEmpty = offers.length === 0;

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link header__logo-link--active" to={AppRoute.Main}>
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41" />
              </Link>
            </div>
            <HeaderNav />
          </div>
        </div>
      </header>

      <main className={`page__main page__main--index${isEmpty ? ' page__main--index-empty' : ''}`}>
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <section className="locations container">
            <CitiesList cities={cityNames} activeCity={activeCity} onCityClick={handleCityClick} />
          </section>
        </div>
        <div className="cities">
          {isEmpty ? (
            <MainEmpty cityName={city.name} />
          ) : (
            <div className="cities__places-container container">
              <section className="cities__places places">
                <h2 className="visually-hidden">Places</h2>
                <b className="places__found">{offers.length} places to stay in {city.name}</b>
                <SortOptions activeSort={activeSort} onSortChange={setActiveSort} />
                <OffersList offers={sortedOffers} onActiveOfferChange={setActiveOfferId} />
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

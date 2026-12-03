import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {AppRoute} from '../../const';
import PlaceCard from '../../components/place-card/place-card';
import HeaderNav from '../../components/header-nav/header-nav';
import Spinner from '../../components/spinner/spinner';
import {useAppDispatch, useAppSelector} from '../../hooks';
import {fetchFavoritesAction} from '../../store/api-actions';
import {selectFavoriteOffersByCity, selectIsFavoritesLoading} from '../../store/selectors';

function FavoritesPage(): JSX.Element {
  const dispatch = useAppDispatch();
  const offersByCity = useAppSelector(selectFavoriteOffersByCity);
  const isFavoritesLoading = useAppSelector(selectIsFavoritesLoading);
  const cities = Object.entries(offersByCity);
  const isEmpty = cities.length === 0;

  useEffect(() => {
    dispatch(fetchFavoritesAction());
  }, [dispatch]);

  if (isEmpty && isFavoritesLoading) {
    return <Spinner />;
  }

  return (
    <div className={`page${isEmpty ? ' page--favorites-empty' : ''}`}>
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link" to={AppRoute.Main}>
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41" />
              </Link>
            </div>
            <HeaderNav />
          </div>
        </div>
      </header>

      <main className={`page__main page__main--favorites${isEmpty ? ' page__main--favorites-empty' : ''}`}>
        <div className="page__favorites-container container">
          {isEmpty ? (
            <section className="favorites favorites--empty">
              <h1 className="visually-hidden">Favorites (empty)</h1>
              <div className="favorites__status-wrapper">
                <b className="favorites__status">Nothing yet saved.</b>
                <p className="favorites__status-description">Save properties to narrow down search or plan your future trips.</p>
              </div>
            </section>
          ) : (
            <section className="favorites">
              <h1 className="favorites__title">Saved listing</h1>
              <ul className="favorites__list">
                {cities.map(([city, cityOffers]) => (
                  <li className="favorites__locations-items" key={city}>
                    <div className="favorites__locations locations locations--current">
                      <div className="locations__item">
                        <Link className="locations__item-link" to={AppRoute.Main}>
                          <span>{city}</span>
                        </Link>
                      </div>
                    </div>
                    <div className="favorites__places">
                      {cityOffers.map((offer) => <PlaceCard key={offer.id} offer={offer} variant="favorites" />)}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
      <footer className="footer container">
        <Link className="footer__logo-link" to={AppRoute.Main}>
          <img className="footer__logo" src="img/logo.svg" alt="6 cities logo" width="64" height="33" />
        </Link>
      </footer>
    </div>
  );
}

export default FavoritesPage;

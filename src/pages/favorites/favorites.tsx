import {useCallback, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {AppRoute} from '../../const';
import PlaceCard from '../../components/place-card/place-card';
import Header from '../../components/header/header';
import Spinner from '../../components/spinner/spinner';
import FavoritesEmpty from '../../components/favorites-empty/favorites-empty';
import ServerError from '../../components/server-error/server-error';
import {useAppDispatch, useAppSelector} from '../../hooks';
import {fetchFavoritesAction} from '../../store/api-actions';
import {
  selectFavoriteOffersByCity,
  selectHasFavoritesError,
  selectIsFavoritesLoading,
} from '../../store/selectors';

function FavoritesPage(): JSX.Element {
  const dispatch = useAppDispatch();
  const offersByCity = useAppSelector(selectFavoriteOffersByCity);
  const isFavoritesLoading = useAppSelector(selectIsFavoritesLoading);
  const hasFavoritesError = useAppSelector(selectHasFavoritesError);
  const cityGroups = Object.entries(offersByCity);
  const isEmpty = cityGroups.length === 0;

  const loadFavorites = useCallback(() => {
    dispatch(fetchFavoritesAction());
  }, [dispatch]);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const handleRetryClick = () => {
    loadFavorites();
  };

  if (hasFavoritesError && !isFavoritesLoading) {
    return <ServerError onRetry={handleRetryClick} />;
  }

  if (isEmpty && isFavoritesLoading) {
    return <Spinner />;
  }

  return (
    <div className={`page${isEmpty ? ' page--favorites-empty' : ''}`}>
      <Header />

      <main className={`page__main page__main--favorites${isEmpty ? ' page__main--favorites-empty' : ''}`}>
        <div className="page__favorites-container container">
          {isEmpty ? (
            <FavoritesEmpty />
          ) : (
            <section className="favorites">
              <h1 className="favorites__title">Saved listing</h1>
              <ul className="favorites__list">
                {cityGroups.map(([city, cityOffers]) => (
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

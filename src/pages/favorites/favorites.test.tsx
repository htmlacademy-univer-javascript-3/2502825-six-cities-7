import {render, screen} from '@testing-library/react';
import {AuthorizationStatus, NameSpace} from '../../const';
import {fetchFavoritesAction} from '../../store/api-actions';
import {extractActionsTypes, makeFakeAuthInfo, makeFakeOfferPreview} from '../../test-mocks';
import {wrapWithHistory, wrapWithStore} from '../../test-wrappers';
import {OfferPreview} from '../../types';
import {getCityByName} from '../../utils';
import FavoritesPage from './favorites';

describe('Page: FavoritesPage', () => {
  const amsterdam = getCityByName('Amsterdam');

  const renderFavoritesPage = (favorites: OfferPreview[], isFavoritesLoading = false, hasFavoritesError = false) => {
    const {wrappedComponent, mockStore} = wrapWithStore(wrapWithHistory(<FavoritesPage />), {
      [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeAuthInfo()},
      [NameSpace.Favorites]: {favorites, isFavoritesLoading, hasFavoritesError},
    });
    const {container} = render(wrappedComponent);

    return {container, mockStore};
  };

  it('should load favorites from server on mount', () => {
    const {mockStore} = renderFavoritesPage([]);

    expect(extractActionsTypes(mockStore.getActions())).toContain(fetchFavoritesAction.pending.type);
  });

  it('should render favorites grouped by city', () => {
    const parisOffers = [
      {...makeFakeOfferPreview(), isFavorite: true},
      {...makeFakeOfferPreview(), isFavorite: true},
    ];
    const amsterdamOffer = {
      ...makeFakeOfferPreview(),
      isFavorite: true,
      city: {name: amsterdam.name, location: {...amsterdam.location}},
    };

    const {container} = renderFavoritesPage([...parisOffers, amsterdamOffer]);

    expect(screen.getByText('Saved listing')).toBeInTheDocument();
    const cityGroups = container.querySelectorAll('.favorites__locations-items');
    expect(cityGroups).toHaveLength(2);
    expect(cityGroups[0]).toHaveTextContent('Paris');
    expect(cityGroups[0].querySelectorAll('article')).toHaveLength(parisOffers.length);
    expect(cityGroups[1]).toHaveTextContent('Amsterdam');
    expect(cityGroups[1].querySelectorAll('article')).toHaveLength(1);
  });

  it('should render empty state when there are no favorites', () => {
    const {container} = renderFavoritesPage([]);

    expect(screen.getByText('Nothing yet saved.')).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass('page--favorites-empty');
  });

  it('should render server error when favorites failed to load', () => {
    renderFavoritesPage([], false, true);

    expect(screen.getByText('Server is not available')).toBeInTheDocument();
    expect(screen.queryByText('Nothing yet saved.')).not.toBeInTheDocument();
  });

  it('should render spinner while favorites are loading', () => {
    renderFavoritesPage([], true);

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });
});

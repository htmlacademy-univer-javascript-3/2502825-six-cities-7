import {render, screen} from '@testing-library/react';
import {createMemoryHistory, MemoryHistory} from 'history';
import {AppRoute, AuthorizationStatus, NameSpace} from '../const';
import {checkAuthAction, fetchFavoritesAction, fetchOffersAction} from '../store/api-actions';
import {
  extractActionsTypes,
  makeFakeAuthInfo,
  makeFakeOffer,
  makeFakeOfferPreview,
  makeFakeStore,
} from '../test-mocks';
import {wrapWithHistory, wrapWithStore} from '../test-wrappers';
import {State} from '../types';
import App from './app';

const makeAuthState = (): Partial<State> => ({
  [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeAuthInfo()},
});

describe('Application Routing', () => {
  let mockHistory: MemoryHistory;

  const renderApp = (initialState: Partial<State> = {}) => {
    const {wrappedComponent, mockStore} = wrapWithStore(wrapWithHistory(<App />, mockHistory), initialState);
    render(wrappedComponent);

    return mockStore;
  };

  beforeEach(() => {
    mockHistory = createMemoryHistory();
  });

  it('should load offers and check authorization on start', () => {
    mockHistory.push(AppRoute.Main);

    const actionTypes = extractActionsTypes(renderApp().getActions());

    expect(actionTypes).toContain(fetchOffersAction.pending.type);
    expect(actionTypes).toContain(checkAuthAction.pending.type);
    expect(actionTypes).not.toContain(fetchFavoritesAction.pending.type);
  });

  it('should load favorites when user is authorized', () => {
    mockHistory.push(AppRoute.Main);

    const actionTypes = extractActionsTypes(renderApp(makeAuthState()).getActions());

    expect(actionTypes).toContain(fetchFavoritesAction.pending.type);
  });

  it('should render "Spinner" while offers are loading', () => {
    mockHistory.push(AppRoute.Main);

    renderApp({
      [NameSpace.Offers]: {offers: [], isOffersLoading: true, hasOffersError: false},
    });

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should render "Spinner" while authorization status is unknown', () => {
    mockHistory.push(AppRoute.Main);

    renderApp({
      [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Unknown, user: null},
    });

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should render "MainPage" when user navigate to "/"', () => {
    mockHistory.push(AppRoute.Main);

    renderApp();

    expect(screen.getByText('Cities')).toBeInTheDocument();
    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
  });

  it('should render offers count on "MainPage" when there are offers in active city', () => {
    const offers = [makeFakeOfferPreview(), makeFakeOfferPreview()];
    mockHistory.push(AppRoute.Main);

    renderApp({
      [NameSpace.Offers]: {offers, isOffersLoading: false, hasOffersError: false},
    });

    expect(screen.getByText(`${offers.length} places to stay in Paris`)).toBeInTheDocument();
  });

  it('should render server error on "/" when offers failed to load', () => {
    mockHistory.push(AppRoute.Main);

    renderApp({
      [NameSpace.Offers]: {offers: [], isOffersLoading: false, hasOffersError: true},
    });

    expect(screen.getByText('Server is not available')).toBeInTheDocument();
  });

  it('should render "LoginPage" when unauthorized user navigate to "/login"', () => {
    mockHistory.push(AppRoute.Login);

    renderApp();

    expect(screen.getByRole('heading', {name: 'Sign in'})).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
  });

  it('should redirect to "MainPage" when authorized user navigate to "/login"', () => {
    mockHistory.push(AppRoute.Login);

    renderApp(makeAuthState());

    expect(mockHistory.location.pathname).toBe(AppRoute.Main);
    expect(screen.getByText('Cities')).toBeInTheDocument();
  });

  it('should render "FavoritesPage" when authorized user navigate to "/favorites"', () => {
    mockHistory.push(AppRoute.Favorites);

    renderApp(makeAuthState());

    expect(screen.getByText('Nothing yet saved.')).toBeInTheDocument();
  });

  it('should redirect to "LoginPage" when unauthorized user navigate to "/favorites"', () => {
    mockHistory.push(AppRoute.Favorites);

    renderApp();

    expect(mockHistory.location.pathname).toBe(AppRoute.Login);
    expect(screen.getByRole('heading', {name: 'Sign in'})).toBeInTheDocument();
  });

  it('should render "OfferPage" when user navigate to "/offer/:id"', () => {
    const offer = makeFakeOffer();
    mockHistory.push(`/offer/${offer.id}`);

    renderApp({
      [NameSpace.Offer]: {...makeFakeStore()[NameSpace.Offer], offer},
    });

    expect(screen.getByRole('heading', {name: offer.title})).toBeInTheDocument();
    expect(screen.getByText('Other places in the neighbourhood')).toBeInTheDocument();
  });

  it('should render "NotFoundPage" when offer does not exist', () => {
    mockHistory.push('/offer/unknown-id');

    renderApp({
      [NameSpace.Offer]: {...makeFakeStore()[NameSpace.Offer], isOfferNotFound: true},
    });

    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
  });

  it('should render "NotFoundPage" when user navigate to non-existent route', () => {
    mockHistory.push('/non-existent-route');

    renderApp();

    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'Go to main page'})).toBeInTheDocument();
  });
});

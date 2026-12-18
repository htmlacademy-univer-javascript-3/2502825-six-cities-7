import {StatusCodes} from 'http-status-codes';
import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {createMemoryHistory} from 'history';
import {APIRoute, AppRoute, AuthorizationStatus, NameSpace} from '../../const';
import {logoutAction} from '../../store/api-actions';
import {extractActionsTypes, makeFakeAuthInfo, makeFakeOfferPreview} from '../../test-mocks';
import {wrapWithHistory, wrapWithStore} from '../../test-wrappers';
import HeaderNavigation from './header-navigation';

describe('Component: HeaderNavigation', () => {
  const makeAuthState = () => ({
    [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeAuthInfo()},
  });

  it('should render "Sign in" link when user is not authorized', () => {
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<HeaderNavigation />), {
      [NameSpace.User]: {authorizationStatus: AuthorizationStatus.NoAuth, user: null},
    });

    render(wrappedComponent);

    expect(screen.getByText('Sign in')).toBeInTheDocument();
    expect(screen.queryByText('Sign out')).not.toBeInTheDocument();
  });

  it('should render email, favorites count and "Sign out" when user is authorized', () => {
    const user = makeFakeAuthInfo();
    const favorites = [makeFakeOfferPreview(), makeFakeOfferPreview()];
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<HeaderNavigation />), {
      [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user},
      [NameSpace.Favorites]: {favorites, isFavoritesLoading: false, hasFavoritesError: false},
    });

    render(wrappedComponent);

    expect(screen.getByText(user.email)).toBeInTheDocument();
    expect(screen.getByText(String(favorites.length))).toHaveClass('header__favorite-count');
    expect(screen.getByText('Sign out')).toBeInTheDocument();
    expect(screen.queryByText('Sign in')).not.toBeInTheDocument();
  });

  it('should navigate to "/login" on "Sign in" click', async () => {
    const mockHistory = createMemoryHistory();
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<HeaderNavigation />, mockHistory));
    render(wrappedComponent);

    await userEvent.click(screen.getByText('Sign in'));

    expect(mockHistory.location.pathname).toBe(AppRoute.Login);
  });

  it('should navigate to "/favorites" on email click', async () => {
    const mockHistory = createMemoryHistory();
    const authState = makeAuthState();
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<HeaderNavigation />, mockHistory), authState);
    render(wrappedComponent);

    await userEvent.click(screen.getByText(authState[NameSpace.User].user.email));

    expect(mockHistory.location.pathname).toBe(AppRoute.Favorites);
  });

  it('should dispatch "logoutAction" on "Sign out" click', async () => {
    const {wrappedComponent, mockStore, mockAxiosAdapter} = wrapWithStore(wrapWithHistory(<HeaderNavigation />), makeAuthState());
    mockAxiosAdapter.onDelete(APIRoute.Logout).reply(StatusCodes.NO_CONTENT);
    render(wrappedComponent);

    await userEvent.click(screen.getByText('Sign out'));

    await waitFor(() => {
      expect(extractActionsTypes(mockStore.getActions())).toEqual([
        logoutAction.pending.type,
        logoutAction.fulfilled.type,
      ]);
    });
  });
});

import {render, screen} from '@testing-library/react';
import {createMemoryHistory, MemoryHistory} from 'history';
import {Route, Routes} from 'react-router-dom';
import {AppRoute, AuthorizationStatus, NameSpace} from '../../const';
import {makeFakeAuthInfo} from '../../test-mocks';
import {wrapWithHistory, wrapWithStore} from '../../test-wrappers';
import PrivateRoute from './private-route';

describe('Component: PrivateRoute', () => {
  let mockHistory: MemoryHistory;

  const renderPrivateRoute = (authorizationStatus: AuthorizationStatus) => {
    const user = authorizationStatus === AuthorizationStatus.Auth ? makeFakeAuthInfo() : null;
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(
      <Routes>
        <Route path={AppRoute.Login} element={<span>Public Route</span>} />
        <Route
          path={AppRoute.Favorites}
          element={
            <PrivateRoute>
              <span>Private Route</span>
            </PrivateRoute>
          }
        />
      </Routes>,
      mockHistory
    ), {
      [NameSpace.User]: {authorizationStatus, user},
    });

    render(wrappedComponent);
  };

  beforeEach(() => {
    mockHistory = createMemoryHistory();
    mockHistory.push(AppRoute.Favorites);
  });

  it('should render private component when user is authorized', () => {
    renderPrivateRoute(AuthorizationStatus.Auth);

    expect(screen.getByText('Private Route')).toBeInTheDocument();
    expect(screen.queryByText('Public Route')).not.toBeInTheDocument();
    expect(mockHistory.location.pathname).toBe(AppRoute.Favorites);
  });

  it('should redirect to "/login" when user is not authorized', () => {
    renderPrivateRoute(AuthorizationStatus.NoAuth);

    expect(screen.getByText('Public Route')).toBeInTheDocument();
    expect(screen.queryByText('Private Route')).not.toBeInTheDocument();
    expect(mockHistory.location.pathname).toBe(AppRoute.Login);
  });

  it('should redirect to "/login" when authorization status is unknown', () => {
    renderPrivateRoute(AuthorizationStatus.Unknown);

    expect(screen.getByText('Public Route')).toBeInTheDocument();
    expect(screen.queryByText('Private Route')).not.toBeInTheDocument();
  });
});

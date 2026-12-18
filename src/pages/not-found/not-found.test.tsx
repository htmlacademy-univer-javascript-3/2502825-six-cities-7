import {render, screen} from '@testing-library/react';
import {AuthorizationStatus, NameSpace} from '../../const';
import {makeFakeAuthInfo} from '../../test-mocks';
import {wrapWithHistory, wrapWithStore} from '../../test-wrappers';
import NotFoundPage from './not-found';

describe('Page: NotFoundPage', () => {
  it('should render message and link to main page', () => {
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<NotFoundPage />));

    render(wrappedComponent);

    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'Go to main page'})).toHaveAttribute('href', '/');
  });

  it('should render "Sign in" link in header for unauthorized user', () => {
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<NotFoundPage />));

    render(wrappedComponent);

    expect(screen.getByText('Sign in')).toBeInTheDocument();
  });

  it('should render user email in header for authorized user', () => {
    const user = makeFakeAuthInfo();
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<NotFoundPage />), {
      [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user},
    });

    render(wrappedComponent);

    expect(screen.getByText(user.email)).toBeInTheDocument();
    expect(screen.getByText('Sign out')).toBeInTheDocument();
  });
});

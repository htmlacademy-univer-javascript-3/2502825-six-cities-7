import {render, screen} from '@testing-library/react';
import {AppRoute} from '../../const';
import {wrapWithHistory, wrapWithStore} from '../../test-wrappers';
import Header from './header';

describe('Component: Header', () => {
  it('should render logo link to main page and navigation', () => {
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<Header />));

    render(wrappedComponent);

    expect(screen.getByAltText('6 cities logo').closest('a')).toHaveAttribute('href', AppRoute.Main);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('should render active logo link when "isLogoActive" is true', () => {
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<Header isLogoActive />));

    render(wrappedComponent);

    expect(screen.getByAltText('6 cities logo').closest('a')).toHaveClass('header__logo-link--active');
  });

  it('should render inactive logo link by default', () => {
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<Header />));

    render(wrappedComponent);

    expect(screen.getByAltText('6 cities logo').closest('a')).not.toHaveClass('header__logo-link--active');
  });
});

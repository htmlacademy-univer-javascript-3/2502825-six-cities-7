import {memo} from 'react';
import {Link} from 'react-router-dom';
import {AppRoute} from '../../const';
import HeaderNavigation from '../header-navigation/header-navigation';

type HeaderProps = {
  isLogoActive?: boolean;
};

function Header({isLogoActive = false}: HeaderProps): JSX.Element {
  return (
    <header className="header">
      <div className="container">
        <div className="header__wrapper">
          <div className="header__left">
            <Link className={`header__logo-link${isLogoActive ? ' header__logo-link--active' : ''}`} to={AppRoute.Main}>
              <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41" />
            </Link>
          </div>
          <HeaderNavigation />
        </div>
      </div>
    </header>
  );
}

const MemoizedHeader = memo(Header);

export default MemoizedHeader;

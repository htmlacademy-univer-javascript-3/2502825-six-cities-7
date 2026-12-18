import {FormEvent, useRef, useState} from 'react';
import {Link, Navigate} from 'react-router-dom';
import {AppRoute, AuthorizationStatus} from '../../const';
import {useAppDispatch, useAppSelector, useIsMounted} from '../../hooks';
import {loginAction} from '../../store/api-actions';
import {changeCity} from '../../store/app-process/app-process';
import {selectAuthorizationStatus} from '../../store/selectors';
import {getRandomCity} from '../../utils';
import Header from '../../components/header/header';
import './login.css';

const PASSWORD_PATTERN = '(?=.*[A-Za-z])(?=.*\\d)\\S+';
const PASSWORD_REG_EXP = new RegExp(`^${PASSWORD_PATTERN}$`);

const FormField = {
  Email: 'email',
  Password: 'password',
} as const;

function LoginPage(): JSX.Element {
  const dispatch = useAppDispatch();
  const formRef = useRef<HTMLFormElement>(null);
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const checkIsMounted = useIsMounted();
  const [randomCity] = useState(getRandomCity);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleCityClick = () => {
    dispatch(changeCity(randomCity));
  };

  const handleFormSubmit = (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();

    if (!formRef.current) {
      return;
    }

    const formData = new FormData(formRef.current);
    const email = String(formData.get(FormField.Email) ?? '').trim();
    const password = String(formData.get(FormField.Password) ?? '');

    if (!email || !PASSWORD_REG_EXP.test(password)) {
      return;
    }

    setIsSubmitting(true);
    setHasError(false);

    dispatch(loginAction({email, password}))
      .unwrap()
      .catch(() => {
        if (checkIsMounted()) {
          setHasError(true);
        }
      })
      .finally(() => {
        if (checkIsMounted()) {
          setIsSubmitting(false);
        }
      });
  };

  if (authorizationStatus === AuthorizationStatus.Auth) {
    return <Navigate to={AppRoute.Main} />;
  }

  return (
    <div className="page page--gray page--login">
      <Header />

      <main className="page__main page__main--login">
        <div className="page__login-container container">
          <section className="login">
            <h1 className="login__title">Sign in</h1>
            <form ref={formRef} className="login__form form" action="#" method="post" onSubmit={handleFormSubmit}>
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden">E-mail</label>
                <input className="login__input form__input" type="email" name={FormField.Email} placeholder="Email" required />
              </div>
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden">Password</label>
                <input
                  className="login__input form__input"
                  type="password"
                  name={FormField.Password}
                  placeholder="Password"
                  pattern={PASSWORD_PATTERN}
                  title="Password must contain at least one letter and one digit, without spaces"
                  required
                />
              </div>
              {hasError && (
                <p className="login__error" role="alert">
                  Failed to sign in. Server is not available, please try again later.
                </p>
              )}
              <button className="login__submit form__submit button" type="submit" disabled={isSubmitting}>Sign in</button>
            </form>
          </section>
          <section className="locations locations--login locations--current">
            <div className="locations__item">
              <Link className="locations__item-link" to={AppRoute.Main} onClick={handleCityClick}>
                <span>{randomCity}</span>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default LoginPage;

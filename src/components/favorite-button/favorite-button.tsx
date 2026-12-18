import {memo, useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {AppRoute, AuthorizationStatus} from '../../const';
import {useAppDispatch, useAppSelector, useIsMounted} from '../../hooks';
import {changeFavoriteStatusAction} from '../../store/api-actions';
import {selectAuthorizationStatus} from '../../store/selectors';
import {OfferId} from '../../types';
import './favorite-button.css';

const BUTTON_SETTINGS = {
  placeCard: {classPrefix: 'place-card', width: 18, height: 19},
  offer: {classPrefix: 'offer', width: 31, height: 33},
} as const;

const ERROR_SHOW_TIME = 3000;

type FavoriteButtonVariant = keyof typeof BUTTON_SETTINGS;

type FavoriteButtonProps = {
  offerId: OfferId;
  isFavorite: boolean;
  variant: FavoriteButtonVariant;
};

function FavoriteButton({offerId, isFavorite, variant}: FavoriteButtonProps): JSX.Element {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const checkIsMounted = useIsMounted();
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const [isPending, setIsPending] = useState(false);
  const [hasError, setHasError] = useState(false);
  const {classPrefix, width, height} = BUTTON_SETTINGS[variant];

  useEffect(() => {
    if (!hasError) {
      return;
    }

    let isMounted = true;

    const timeoutId = setTimeout(() => {
      if (isMounted) {
        setHasError(false);
      }
    }, ERROR_SHOW_TIME);

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [hasError]);

  const handleButtonClick = () => {
    if (authorizationStatus !== AuthorizationStatus.Auth) {
      navigate(AppRoute.Login);
      return;
    }

    setIsPending(true);
    setHasError(false);

    dispatch(changeFavoriteStatusAction({offerId, isFavorite: !isFavorite}))
      .unwrap()
      .catch(() => {
        if (checkIsMounted()) {
          setHasError(true);
        }
      })
      .finally(() => {
        if (checkIsMounted()) {
          setIsPending(false);
        }
      });
  };

  return (
    <>
      <button
        className={`${classPrefix}__bookmark-button ${isFavorite ? `${classPrefix}__bookmark-button--active` : ''} button`}
        type="button"
        disabled={isPending}
        onClick={handleButtonClick}
      >
        <svg className={`${classPrefix}__bookmark-icon`} width={width} height={height}>
          <use xlinkHref="#icon-bookmark"></use>
        </svg>
        <span className="visually-hidden">{isFavorite ? 'In bookmarks' : 'To bookmarks'}</span>
      </button>
      {hasError && (
        <p className="favorite-button__error" role="alert">
          Failed to update favorites. Server is not available, please try again later.
        </p>
      )}
    </>
  );
}

const MemoizedFavoriteButton = memo(FavoriteButton);

export default MemoizedFavoriteButton;

import {memo, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {AppRoute, AuthorizationStatus} from '../../const';
import {useAppDispatch, useAppSelector} from '../../hooks';
import {changeFavoriteStatusAction} from '../../store/api-actions';
import {selectAuthorizationStatus} from '../../store/selectors';
import {OfferPreview} from '../../types/offer';

const IconSize = {
  'place-card': {width: 18, height: 19},
  offer: {width: 31, height: 33},
} as const;

type FavoriteButtonProps = {
  offerId: OfferPreview['id'];
  isFavorite: boolean;
  variant: keyof typeof IconSize;
};

function FavoriteButton({offerId, isFavorite, variant}: FavoriteButtonProps): JSX.Element {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const [isPending, setIsPending] = useState(false);

  const handleClick = () => {
    if (authorizationStatus !== AuthorizationStatus.Auth) {
      navigate(AppRoute.Login);
      return;
    }

    setIsPending(true);
    dispatch(changeFavoriteStatusAction({offerId, isFavorite: !isFavorite}))
      .finally(() => setIsPending(false));
  };

  return (
    <button
      className={`${variant}__bookmark-button ${isFavorite ? `${variant}__bookmark-button--active` : ''} button`}
      type="button"
      disabled={isPending}
      onClick={handleClick}
    >
      <svg className={`${variant}__bookmark-icon`} {...IconSize[variant]}>
        <use xlinkHref="#icon-bookmark"></use>
      </svg>
      <span className="visually-hidden">{isFavorite ? 'In bookmarks' : 'To bookmarks'}</span>
    </button>
  );
}

const MemoizedFavoriteButton = memo(FavoriteButton);

export default MemoizedFavoriteButton;

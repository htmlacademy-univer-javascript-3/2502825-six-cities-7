import {memo} from 'react';
import {Link, generatePath} from 'react-router-dom';
import {AppRoute} from '../../const';
import {ActiveOfferChangeHandler, OfferPreview} from '../../types';
import {capitalize, getRatingWidth} from '../../utils';
import FavoriteButton from '../favorite-button/favorite-button';

const CARD_SETTINGS = {
  cities: {classPrefix: 'cities', width: 260, height: 200, infoClassName: ''},
  favorites: {classPrefix: 'favorites', width: 150, height: 110, infoClassName: 'favorites__card-info'},
  nearPlaces: {classPrefix: 'near-places', width: 260, height: 200, infoClassName: ''},
} as const;

type PlaceCardVariant = keyof typeof CARD_SETTINGS;

type PlaceCardProps = {
  offer: OfferPreview;
  variant?: PlaceCardVariant;
  onActiveOfferChange?: ActiveOfferChangeHandler;
};

function PlaceCard({offer, variant = 'cities', onActiveOfferChange}: PlaceCardProps): JSX.Element {
  const {id, title, type, price, previewImage, isFavorite, isPremium, rating} = offer;
  const offerLink = generatePath(AppRoute.Offer, {id});
  const {classPrefix, width, height, infoClassName} = CARD_SETTINGS[variant];

  const handleCardMouseEnter = () => {
    onActiveOfferChange?.(id);
  };

  const handleCardMouseLeave = () => {
    onActiveOfferChange?.(null);
  };

  return (
    <article
      className={`${classPrefix}__card place-card`}
      onMouseEnter={handleCardMouseEnter}
      onMouseLeave={handleCardMouseLeave}
    >
      {isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div className={`${classPrefix}__image-wrapper place-card__image-wrapper`}>
        <Link to={offerLink}>
          <img className="place-card__image" src={previewImage} width={width} height={height} alt={title} />
        </Link>
      </div>
      <div className={`${infoClassName} place-card__info`}>
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <FavoriteButton offerId={id} isFavorite={isFavorite} variant="placeCard" />
        </div>
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span style={{width: getRatingWidth(rating)}}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <h2 className="place-card__name">
          <Link to={offerLink}>{title}</Link>
        </h2>
        <p className="place-card__type">{capitalize(type)}</p>
      </div>
    </article>
  );
}

const MemoizedPlaceCard = memo(PlaceCard);

export default MemoizedPlaceCard;

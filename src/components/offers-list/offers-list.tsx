import {memo} from 'react';
import PlaceCard from '../place-card/place-card';
import {ActiveOfferChangeHandler, OfferPreview} from '../../types';

const LIST_CLASS_NAMES = {
  cities: 'cities__places-list places__list tabs__content',
  nearPlaces: 'near-places__list places__list',
} as const;

type OffersListVariant = keyof typeof LIST_CLASS_NAMES;

type OffersListProps = {
  offers: OfferPreview[];
  variant?: OffersListVariant;
  onActiveOfferChange?: ActiveOfferChangeHandler;
};

function OffersList({offers, variant = 'cities', onActiveOfferChange}: OffersListProps): JSX.Element {
  return (
    <div className={LIST_CLASS_NAMES[variant]}>
      {offers.map((offer) => (
        <PlaceCard
          key={offer.id}
          offer={offer}
          variant={variant}
          onActiveOfferChange={onActiveOfferChange}
        />
      ))}
    </div>
  );
}

const MemoizedOffersList = memo(OffersList);

export default MemoizedOffersList;

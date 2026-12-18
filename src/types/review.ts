import {Host, OfferId} from './offer';

export type Review = {
  id: string;
  date: string;
  user: Host;
  comment: string;
  rating: number;
};

export type NewReview = {
  offerId: OfferId;
  comment: string;
  rating: number;
};

import {memo} from 'react';
import {Review as ReviewInfo} from '../../types';
import {getRatingWidth} from '../../utils';

const ReviewDate = {
  Locale: 'en-US',
  IsoLength: 'YYYY-MM-DD'.length,
  Options: {month: 'long', year: 'numeric'},
} as const;

type ReviewProps = {
  review: ReviewInfo;
};

function Review({review}: ReviewProps): JSX.Element {
  const {date, user, comment, rating} = review;
  const reviewDate = new Date(date);

  return (
    <li className="reviews__item">
      <div className="reviews__user user">
        <div className="reviews__avatar-wrapper user__avatar-wrapper">
          <img className="reviews__avatar user__avatar" src={user.avatarUrl} width="54" height="54" alt="Reviews avatar" />
        </div>
        <span className="reviews__user-name">
          {user.name}
        </span>
      </div>
      <div className="reviews__info">
        <div className="reviews__rating rating">
          <div className="reviews__stars rating__stars">
            <span style={{width: getRatingWidth(rating)}}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <p className="reviews__text">
          {comment}
        </p>
        <time className="reviews__time" dateTime={reviewDate.toISOString().slice(0, ReviewDate.IsoLength)}>
          {reviewDate.toLocaleString(ReviewDate.Locale, ReviewDate.Options)}
        </time>
      </div>
    </li>
  );
}

const MemoizedReview = memo(Review);

export default MemoizedReview;

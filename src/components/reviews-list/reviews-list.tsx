import {memo, useMemo} from 'react';
import Review from '../review/review';
import {Review as ReviewInfo} from '../../types';
import {DisplayLimit} from '../../const';

type ReviewsListProps = {
  reviews: ReviewInfo[];
};

function ReviewsList({reviews}: ReviewsListProps): JSX.Element {
  const shownReviews = useMemo(
    () => [...reviews]
      .sort((firstReview, secondReview) => Date.parse(secondReview.date) - Date.parse(firstReview.date))
      .slice(0, DisplayLimit.Reviews),
    [reviews]
  );

  return (
    <>
      <h2 className="reviews__title">Reviews &middot; <span className="reviews__amount">{reviews.length}</span></h2>
      <ul className="reviews__list">
        {shownReviews.map((review) => <Review key={review.id} review={review} />)}
      </ul>
    </>
  );
}

const MemoizedReviewsList = memo(ReviewsList);

export default MemoizedReviewsList;

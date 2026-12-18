import {StatusCodes} from 'http-status-codes';
import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {APIRoute, RATING_OPTIONS} from '../../const';
import {postReviewAction} from '../../store/api-actions';
import {extractActionsTypes, makeFakeReview} from '../../test-mocks';
import {wrapWithStore} from '../../test-wrappers';
import ReviewForm from './review-form';

const OFFER_ID = 'some-id';
const TestComment = {
  Valid: 'Nice place to stay, '.repeat(3),
  Short: 'Too short',
} as const;

describe('Component: ReviewForm', () => {
  const fillForm = async (comment: string) => {
    await userEvent.click(screen.getByTitle('perfect'));
    await userEvent.type(screen.getByLabelText('Your review'), comment);
  };

  it('should render empty form with disabled submit button', () => {
    const {wrappedComponent} = wrapWithStore(<ReviewForm offerId={OFFER_ID} />);

    render(wrappedComponent);

    expect(screen.getByLabelText('Your review')).toHaveValue('');
    expect(screen.getAllByRole('radio')).toHaveLength(RATING_OPTIONS.length);
    screen.getAllByRole('radio').forEach((input) => expect(input).not.toBeChecked());
    expect(screen.getByRole('button', {name: 'Submit'})).toBeDisabled();
  });

  it('should enable submit button when rating is set and comment is long enough', async () => {
    const {wrappedComponent} = wrapWithStore(<ReviewForm offerId={OFFER_ID} />);
    render(wrappedComponent);

    await fillForm(TestComment.Valid);

    expect(screen.getByRole('radio', {checked: true})).toHaveAttribute('value', '5');
    expect(screen.getByRole('button', {name: 'Submit'})).toBeEnabled();
  });

  it('should keep submit button disabled when comment is too short', async () => {
    const {wrappedComponent} = wrapWithStore(<ReviewForm offerId={OFFER_ID} />);
    render(wrappedComponent);

    await fillForm(TestComment.Short);

    expect(screen.getByRole('button', {name: 'Submit'})).toBeDisabled();
  });

  it('should block form while sending and clear it after success', async () => {
    let finishRequest: () => void = () => undefined;
    const {wrappedComponent, mockStore, mockAxiosAdapter} = wrapWithStore(<ReviewForm offerId={OFFER_ID} />);
    mockAxiosAdapter.onPost(`${APIRoute.Comments}/${OFFER_ID}`).reply(() => new Promise((resolve) => {
      finishRequest = () => resolve([StatusCodes.CREATED, makeFakeReview()]);
    }));
    render(wrappedComponent);
    await fillForm(TestComment.Valid);

    await userEvent.click(screen.getByRole('button', {name: 'Submit'}));

    expect(screen.getByLabelText('Your review')).toBeDisabled();
    expect(screen.getByRole('button', {name: 'Submit'})).toBeDisabled();

    finishRequest();

    await waitFor(() => {
      expect(screen.getByLabelText('Your review')).toBeEnabled();
    });
    expect(screen.getByLabelText('Your review')).toHaveValue('');
    expect(screen.queryByRole('radio', {checked: true})).not.toBeInTheDocument();
    expect(extractActionsTypes(mockStore.getActions())).toEqual([
      postReviewAction.pending.type,
      postReviewAction.fulfilled.type,
    ]);
    expect(JSON.parse(mockAxiosAdapter.history.post[0].data as string)).toEqual({
      comment: TestComment.Valid.trim(),
      rating: 5,
    });
  });

  it('should show error and keep entered data when sending failed', async () => {
    const {wrappedComponent, mockAxiosAdapter} = wrapWithStore(<ReviewForm offerId={OFFER_ID} />);
    mockAxiosAdapter.onPost(`${APIRoute.Comments}/${OFFER_ID}`).reply(StatusCodes.BAD_REQUEST);
    render(wrappedComponent);
    await fillForm(TestComment.Valid);

    await userEvent.click(screen.getByRole('button', {name: 'Submit'}));

    expect(await screen.findByText('Failed to send your review. Please try again.')).toBeInTheDocument();
    expect(screen.getByLabelText('Your review')).toHaveValue(TestComment.Valid);
    expect(screen.getByLabelText('Your review')).toBeEnabled();
  });
});

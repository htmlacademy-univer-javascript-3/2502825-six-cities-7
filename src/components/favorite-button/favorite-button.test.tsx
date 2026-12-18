import {StatusCodes} from 'http-status-codes';
import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {createMemoryHistory} from 'history';
import {APIRoute, AppRoute, AuthorizationStatus, NameSpace} from '../../const';
import {changeFavoriteStatusAction} from '../../store/api-actions';
import {extractActionsTypes, makeFakeAuthInfo, makeFakeOfferPreview} from '../../test-mocks';
import {wrapWithHistory, wrapWithStore} from '../../test-wrappers';
import FavoriteButton from './favorite-button';

describe('Component: FavoriteButton', () => {
  const authState = {
    [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeAuthInfo()},
  };

  it('should render inactive button when offer is not favorite', () => {
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(
      <FavoriteButton offerId="some-id" isFavorite={false} variant="placeCard" />
    ));

    render(wrappedComponent);

    expect(screen.getByRole('button')).not.toHaveClass('place-card__bookmark-button--active');
    expect(screen.getByText('To bookmarks')).toBeInTheDocument();
  });

  it('should render active button when offer is favorite', () => {
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(
      <FavoriteButton offerId="some-id" isFavorite variant="offer" />
    ));

    render(wrappedComponent);

    expect(screen.getByRole('button')).toHaveClass('offer__bookmark-button--active');
    expect(screen.getByText('In bookmarks')).toBeInTheDocument();
  });

  it('should redirect to "/login" on click when user is not authorized', async () => {
    const mockHistory = createMemoryHistory();
    const {wrappedComponent, mockStore} = wrapWithStore(wrapWithHistory(
      <FavoriteButton offerId="some-id" isFavorite={false} variant="placeCard" />,
      mockHistory
    ));
    render(wrappedComponent);

    await userEvent.click(screen.getByRole('button'));

    expect(mockHistory.location.pathname).toBe(AppRoute.Login);
    expect(mockStore.getActions()).toEqual([]);
  });

  it('should add offer to favorites on click when user is authorized', async () => {
    const offer = makeFakeOfferPreview();
    const {wrappedComponent, mockStore, mockAxiosAdapter} = wrapWithStore(wrapWithHistory(
      <FavoriteButton offerId={offer.id} isFavorite={false} variant="placeCard" />
    ), authState);
    mockAxiosAdapter.onPost(`${APIRoute.Favorite}/${offer.id}/1`).reply(StatusCodes.CREATED, {...offer, isFavorite: true});
    render(wrappedComponent);

    await userEvent.click(screen.getByRole('button'));

    await waitFor(() => {
      expect(extractActionsTypes(mockStore.getActions())).toEqual([
        changeFavoriteStatusAction.pending.type,
        changeFavoriteStatusAction.fulfilled.type,
      ]);
    });
  });

  it('should remove offer from favorites on click when offer is favorite', async () => {
    const offer = {...makeFakeOfferPreview(), isFavorite: true};
    const {wrappedComponent, mockStore, mockAxiosAdapter} = wrapWithStore(wrapWithHistory(
      <FavoriteButton offerId={offer.id} isFavorite variant="offer" />
    ), authState);
    mockAxiosAdapter.onPost(`${APIRoute.Favorite}/${offer.id}/0`).reply(StatusCodes.OK, {...offer, isFavorite: false});
    render(wrappedComponent);

    await userEvent.click(screen.getByRole('button'));

    await waitFor(() => {
      expect(extractActionsTypes(mockStore.getActions())).toEqual([
        changeFavoriteStatusAction.pending.type,
        changeFavoriteStatusAction.fulfilled.type,
      ]);
    });
  });

  it('should show error message when server is not available', async () => {
    const offer = makeFakeOfferPreview();
    const {wrappedComponent, mockAxiosAdapter} = wrapWithStore(wrapWithHistory(
      <FavoriteButton offerId={offer.id} isFavorite={false} variant="placeCard" />
    ), authState);
    mockAxiosAdapter.onPost(`${APIRoute.Favorite}/${offer.id}/1`).reply(StatusCodes.INTERNAL_SERVER_ERROR);
    render(wrappedComponent);

    await userEvent.click(screen.getByRole('button'));

    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to update favorites');
    expect(screen.getByRole('button')).toBeEnabled();
  });
});

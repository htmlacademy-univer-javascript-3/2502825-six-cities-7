import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {createMemoryHistory} from 'history';
import {Route, Routes} from 'react-router-dom';
import {AppRoute, AuthorizationStatus, DisplayLimit, NameSpace} from '../../const';
import {fetchNearbyOffersAction, fetchOfferAction, fetchReviewsAction} from '../../store/api-actions';
import {
  extractActionsTypes,
  makeFakeAuthInfo,
  makeFakeOffer,
  makeFakeOfferPreview,
  makeFakeReview,
  makeFakeStore,
} from '../../test-mocks';
import {wrapWithHistory, wrapWithStore} from '../../test-wrappers';
import {Offer, State} from '../../types';
import OfferPage from './offer';

describe('Page: OfferPage', () => {
  const renderOfferPage = (offerId: string, offerState: Partial<State[typeof NameSpace.Offer]>, initialState: Partial<State> = {}) => {
    const mockHistory = createMemoryHistory();
    mockHistory.push(`/offer/${offerId}`);
    const {wrappedComponent, mockStore} = wrapWithStore(wrapWithHistory(
      <Routes>
        <Route path={AppRoute.Offer} element={<OfferPage />} />
      </Routes>,
      mockHistory
    ), {
      [NameSpace.Offer]: {...makeFakeStore()[NameSpace.Offer], ...offerState},
      ...initialState,
    });
    const {container} = render(wrappedComponent);

    return {container, mockStore};
  };

  const makeOffer = (offer: Partial<Offer> = {}): Offer => ({...makeFakeOffer(), ...offer});

  it('should load offer, nearby offers and reviews on mount', () => {
    const {mockStore} = renderOfferPage('some-id', {});

    expect(extractActionsTypes(mockStore.getActions())).toEqual(expect.arrayContaining([
      fetchOfferAction.pending.type,
      fetchNearbyOffersAction.pending.type,
      fetchReviewsAction.pending.type,
    ]));
  });

  it('should render spinner while offer is loading', () => {
    renderOfferPage('some-id', {isOfferLoading: true});

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should render "NotFoundPage" when offer does not exist', () => {
    renderOfferPage('unknown-id', {isOfferNotFound: true});

    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
  });

  it('should render server error instead of endless spinner when offer failed to load', () => {
    renderOfferPage('some-id', {hasOfferError: true});

    expect(screen.getByText('Server is not available')).toBeInTheDocument();
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  it('should reload offer data on "Try again" click', async () => {
    const {mockStore} = renderOfferPage('some-id', {hasOfferError: true});
    mockStore.clearActions();

    await userEvent.click(screen.getByRole('button', {name: 'Try again'}));

    expect(extractActionsTypes(mockStore.getActions())).toEqual(expect.arrayContaining([
      fetchOfferAction.pending.type,
      fetchNearbyOffersAction.pending.type,
      fetchReviewsAction.pending.type,
    ]));
  });

  it('should render full offer info', () => {
    const offer = makeOffer({
      type: 'house',
      isPremium: true,
      rating: 4.8,
      bedrooms: 3,
      maxAdults: 4,
      goods: ['Wifi', 'Heating', 'Kitchen'],
      host: {name: 'Angelina', avatarUrl: 'img/avatar-angelina.jpg', isPro: true},
    });

    const {container} = renderOfferPage(offer.id, {offer});

    expect(screen.getByRole('heading', {name: offer.title})).toBeInTheDocument();
    expect(screen.getByText(offer.description)).toBeInTheDocument();
    expect(screen.getByText('Premium')).toBeInTheDocument();
    expect(screen.getByText('House')).toBeInTheDocument();
    expect(screen.getByText('4.8')).toBeInTheDocument();
    expect(screen.getByText('3 Bedrooms')).toBeInTheDocument();
    expect(screen.getByText('Max 4 adults')).toBeInTheDocument();
    expect(screen.getByText(`€${offer.price}`)).toBeInTheDocument();
    offer.goods.forEach((good) => expect(screen.getByText(good)).toBeInTheDocument());
    expect(screen.getByText('Angelina')).toBeInTheDocument();
    expect(screen.getByText('Pro')).toBeInTheDocument();
    expect(container.querySelector('.offer__avatar-wrapper')).toHaveClass('offer__avatar-wrapper--pro');
  });

  it('should use singular form for one bedroom and one adult', () => {
    const offer = makeOffer({bedrooms: 1, maxAdults: 1});

    renderOfferPage(offer.id, {offer});

    expect(screen.getByText('1 Bedroom')).toBeInTheDocument();
    expect(screen.getByText('Max 1 adult')).toBeInTheDocument();
  });

  it('should render no more than 6 images', () => {
    const images = Array.from({length: 8}, (_item, index) => `img/photo-${index}.jpg`);
    const offer = makeOffer({images});

    const {container} = renderOfferPage(offer.id, {offer});

    const renderedImages = container.querySelectorAll('.offer__image');
    expect(renderedImages).toHaveLength(6);
    expect(renderedImages[0]).toHaveAttribute('src', images[0]);
  });

  it('should render reviews and no more than 3 nearby offers', () => {
    const offer = makeOffer();
    const reviews = [makeFakeReview(), makeFakeReview()];
    const nearbyOffers = Array.from({length: DisplayLimit.NearbyOffers + 1}, makeFakeOfferPreview);

    const {container} = renderOfferPage(offer.id, {offer, reviews, nearbyOffers});

    expect(container.querySelector('.reviews__amount')).toHaveTextContent(String(reviews.length));
    expect(screen.getAllByRole('article')).toHaveLength(DisplayLimit.NearbyOffers);
    expect(container.querySelectorAll('.leaflet-marker-icon')).toHaveLength(DisplayLimit.NearbyOffers + 1);
  });

  it('should render review form only for authorized user', () => {
    const offer = makeOffer();

    renderOfferPage(offer.id, {offer}, {
      [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeAuthInfo()},
    });

    expect(screen.getByLabelText('Your review')).toBeInTheDocument();
  });

  it('should not render review form for unauthorized user', () => {
    const offer = makeOffer();

    renderOfferPage(offer.id, {offer});

    expect(screen.queryByLabelText('Your review')).not.toBeInTheDocument();
  });
});

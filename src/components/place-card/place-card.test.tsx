import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {createMemoryHistory} from 'history';
import {makeFakeOfferPreview} from '../../test-mocks';
import {wrapWithHistory, wrapWithStore} from '../../test-wrappers';
import PlaceCard from './place-card';

describe('Component: PlaceCard', () => {
  it('should render offer info and link to offer page', () => {
    const offer = {...makeFakeOfferPreview(), type: 'room' as const, isPremium: true};
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<PlaceCard offer={offer} />));

    render(wrappedComponent);

    expect(screen.getByText('Premium')).toBeInTheDocument();
    expect(screen.getByText(`€${offer.price}`)).toBeInTheDocument();
    expect(screen.getByText('Room')).toBeInTheDocument();
    expect(screen.getByAltText(offer.title)).toHaveAttribute('src', offer.previewImage);
    screen.getAllByRole('link', {name: offer.title}).forEach((link) => {
      expect(link).toHaveAttribute('href', `/offer/${offer.id}`);
    });
  });

  it('should not render "Premium" mark for regular offer', () => {
    const offer = {...makeFakeOfferPreview(), isPremium: false};
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<PlaceCard offer={offer} />));

    render(wrappedComponent);

    expect(screen.queryByText('Premium')).not.toBeInTheDocument();
  });

  it('should use classes of "favorites" variant', () => {
    const offer = makeFakeOfferPreview();
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<PlaceCard offer={offer} variant="favorites" />));

    render(wrappedComponent);

    expect(screen.getByRole('article')).toHaveClass('favorites__card');
  });

  it('should call "onActiveOfferChange" with offer id on hover and with null on unhover', async () => {
    const offer = makeFakeOfferPreview();
    const handleActiveOfferChange = vi.fn();
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(
      <PlaceCard offer={offer} onActiveOfferChange={handleActiveOfferChange} />
    ));
    render(wrappedComponent);

    await userEvent.hover(screen.getByRole('article'));
    expect(handleActiveOfferChange).toHaveBeenLastCalledWith(offer.id);

    await userEvent.unhover(screen.getByRole('article'));
    expect(handleActiveOfferChange).toHaveBeenLastCalledWith(null);
  });

  it('should navigate to offer page on title click', async () => {
    const offer = makeFakeOfferPreview();
    const mockHistory = createMemoryHistory();
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<PlaceCard offer={offer} />, mockHistory));
    render(wrappedComponent);

    await userEvent.click(screen.getByText(offer.title));

    expect(mockHistory.location.pathname).toBe(`/offer/${offer.id}`);
  });
});

import {render, screen} from '@testing-library/react';
import {makeFakeOfferPreview} from '../../test-mocks';
import {wrapWithHistory, wrapWithStore} from '../../test-wrappers';
import OffersList from './offers-list';

describe('Component: OffersList', () => {
  it('should render card for every offer', () => {
    const offers = [makeFakeOfferPreview(), makeFakeOfferPreview(), makeFakeOfferPreview()];
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<OffersList offers={offers} />));

    render(wrappedComponent);

    expect(screen.getAllByRole('article')).toHaveLength(offers.length);
    offers.forEach(({title}) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  it('should use classes of "nearPlaces" variant', () => {
    const offers = [makeFakeOfferPreview()];
    const {wrappedComponent} = wrapWithStore(wrapWithHistory(<OffersList offers={offers} variant="nearPlaces" />));

    render(wrappedComponent);

    expect(screen.getByRole('article')).toHaveClass('near-places__card');
  });
});

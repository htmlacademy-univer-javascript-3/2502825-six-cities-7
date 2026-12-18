import {render} from '@testing-library/react';
import {CITIES, MarkerUrl} from '../../const';
import {makeFakeOfferPreview} from '../../test-mocks';
import Map from './map';


describe('Component: Map', () => {
  const [firstCity] = CITIES;
  const city = {...firstCity, location: {...firstCity.location}};
  const offers = [makeFakeOfferPreview(), makeFakeOfferPreview(), makeFakeOfferPreview()];

  const getMarkerIcons = (container: HTMLElement) =>
    Array.from(container.querySelectorAll<HTMLImageElement>('.leaflet-marker-icon'))
      .map((marker) => marker.getAttribute('src'));

  it('should render map container with passed class', () => {
    const {container} = render(<Map className="cities__map" city={city} offers={offers} />);

    const map = container.querySelector('section');
    expect(map).toHaveClass('cities__map', 'map', 'leaflet-container');
  });

  it('should render marker for every offer', () => {
    const {container} = render(<Map className="cities__map" city={city} offers={offers} />);

    expect(getMarkerIcons(container)).toEqual([MarkerUrl.Default, MarkerUrl.Default, MarkerUrl.Default]);
  });

  it('should highlight marker of active offer', () => {
    const {container} = render(
      <Map className="cities__map" city={city} offers={offers} activeOfferId={offers[1].id} />
    );

    expect(getMarkerIcons(container)).toEqual([MarkerUrl.Default, MarkerUrl.Active, MarkerUrl.Default]);
  });

  it('should update markers when active offer changes', () => {
    const {container, rerender} = render(
      <Map className="cities__map" city={city} offers={offers} activeOfferId={offers[0].id} />
    );

    rerender(<Map className="cities__map" city={city} offers={offers} activeOfferId={null} />);

    expect(getMarkerIcons(container)).toEqual([MarkerUrl.Default, MarkerUrl.Default, MarkerUrl.Default]);
  });
});

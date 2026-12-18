import {renderHook} from '@testing-library/react';
import {Map as LeafletMap} from 'leaflet';
import useMap from './use-map';

describe('Hook: useMap', () => {
  it('should return null when ref has no element', () => {
    const mapRef = {current: null};

    const {result} = renderHook(() => useMap(mapRef));

    expect(result.current).toBeNull();
  });

  it('should return map instance when ref has element', () => {
    const mapRef = {current: document.createElement('section')};

    const {result} = renderHook(() => useMap(mapRef));

    expect(result.current).toBeInstanceOf(LeafletMap);
  });

  it('should keep the same map instance on rerender', () => {
    const mapRef = {current: document.createElement('section')};

    const {result, rerender} = renderHook(() => useMap(mapRef));
    const firstMap = result.current;
    rerender();

    expect(result.current).toBe(firstMap);
  });

  it('should remove map on unmount', () => {
    const mapRef = {current: document.createElement('section')};

    const {result, unmount} = renderHook(() => useMap(mapRef));
    const removeSpy = vi.spyOn(result.current as LeafletMap, 'remove');
    unmount();

    expect(removeSpy).toHaveBeenCalledTimes(1);
  });
});

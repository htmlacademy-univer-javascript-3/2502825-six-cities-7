import {MutableRefObject, useEffect, useState} from 'react';
import leaflet, {Map as LeafletMap} from 'leaflet';

const TileLayer = {
  Url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  Attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
} as const;

function useMap(mapRef: MutableRefObject<HTMLElement | null>): LeafletMap | null {
  const [map, setMap] = useState<LeafletMap | null>(null);

  useEffect(() => {
    if (!mapRef.current) {
      return;
    }

    const instance = leaflet.map(mapRef.current);
    leaflet.tileLayer(TileLayer.Url, {attribution: TileLayer.Attribution}).addTo(instance);
    setMap(instance);

    return () => {
      instance.remove();
    };
  }, [mapRef]);

  return map;
}

export default useMap;

import {memo, useEffect, useRef} from 'react';
import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {MarkerUrl} from '../../const';
import {useMap} from '../../hooks';
import {ActiveOfferId, City, MapPoint} from '../../types';

const MarkerSize = {
  Width: 27,
  Height: 39,
} as const;

const createMarkerIcon = (iconUrl: string) => leaflet.icon({
  iconUrl,
  iconSize: [MarkerSize.Width, MarkerSize.Height],
  iconAnchor: [MarkerSize.Width / 2, MarkerSize.Height],
});

const MarkerIcon = {
  Default: createMarkerIcon(MarkerUrl.Default),
  Active: createMarkerIcon(MarkerUrl.Active),
} as const;

type MapProps = {
  className: string;
  city: City;
  offers: MapPoint[];
  activeOfferId?: ActiveOfferId;
};

function Map({className, city, offers, activeOfferId = null}: MapProps): JSX.Element {
  const mapRef = useRef<HTMLElement>(null);
  const map = useMap(mapRef);

  useEffect(() => {
    if (!map) {
      return;
    }

    const {latitude, longitude, zoom} = city.location;
    map.setView([latitude, longitude], zoom);
  }, [map, city]);

  useEffect(() => {
    if (!map) {
      return;
    }

    const markers = leaflet.layerGroup(
      offers.map((offer) =>
        leaflet.marker([offer.location.latitude, offer.location.longitude], {
          icon: offer.id === activeOfferId ? MarkerIcon.Active : MarkerIcon.Default,
        })
      )
    ).addTo(map);

    return () => {
      markers.remove();
    };
  }, [map, offers, activeOfferId]);

  return <section className={`${className} map`} ref={mapRef}></section>;
}

const MemoizedMap = memo(Map);

export default MemoizedMap;

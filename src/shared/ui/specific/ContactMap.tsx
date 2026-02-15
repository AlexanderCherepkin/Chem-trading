import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useMemo } from 'react';

// Fix for default marker icons in React Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

export default function ContactMap() {
  // Moscow and Bishkek coordinates
  const locations = useMemo(
    () => [
      {
        position: [55.75057, 37.535698] as [number, number],
        title: 'Moscow Office',
        desc: 'Federation Tower, Moscow',
      },
      {
        position: [42.876359, 74.607198] as [number, number],
        title: 'Bishkek Office',
        desc: 'Kievskaya St 100, Bishkek',
      },
    ],
    [],
  );

  return (
    <div className='h-96 w-full rounded-2xl overflow-hidden border border-white/10 relative z-0'>
      <MapContainer
        center={[48.0, 50.0]}
        zoom={4}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%', background: '#0D1117' }}
        zoomControl={false}
      >
        <ZoomControl position='bottomright' />

        {/* Dark Matter Tiles for the requested aesthetic */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url='https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        />

        {locations.map((loc, idx) => (
          <Marker key={idx} position={loc.position}>
            <Popup className='chem-popup'>
              <div className='text-gray-900'>
                <strong>{loc.title}</strong>
                <br />
                {loc.desc}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

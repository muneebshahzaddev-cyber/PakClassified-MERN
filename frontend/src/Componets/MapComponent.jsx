import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Google-style location pin icon
const locationIcon = new L.Icon({
  iconUrl: 'https://maps.gstatic.com/mapfiles/api-3/images/spotlight-poi2_hdpi.png',
  iconSize: [27, 43],       // size of the icon
  iconAnchor: [13, 43],     // point of the icon which will correspond to marker's location
  popupAnchor: [0, -40],    // point from which the popup should open
});

const MapComponent = () => {
  return (
    <MapContainer
      center={[31.4921843, 74.3371465]}  // EVS Lahore location
      zoom={15}
      style={{ height: '500px', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
      />
      <Marker position={[31.4921843, 74.3371465]} icon={locationIcon}>
        <Popup>EVS Training Institute, Lahore</Popup>
      </Marker>
    </MapContainer>
  );
};

export default MapComponent;

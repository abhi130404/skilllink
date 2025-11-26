import { useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import PopupModal from './PopupModal';
import Button from './Button';
import { useMapEvents } from "react-leaflet";
import Input from './Input';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const LocationPicker = ({ onClose, onLocationSelect, currentAddress }) => {
  const [position, setPosition] = useState(
    currentAddress.lat && currentAddress.lon 
      ? [parseFloat(currentAddress.lat), parseFloat(currentAddress.lon)] 
      : [51.505, -0.09]
  );
  const [address, setAddress] = useState(currentAddress.fullAddress || '');
  const [searchQuery, setSearchQuery] = useState('');
  const mapRef = useRef();

  // Function to parse address components from Nominatim response
  const parseAddressComponents = (addressData) => {
    const components = {
      lineAddress1: '',
      lineAddress2: '',
      city: '',
      state: '',
      pincode: '',
      landMark: '',
      fullAddress: addressData.display_name
    };

    const address = addressData.address;
    
    // Extract address components
    if (address.road) {
      components.lineAddress1 = address.road;
      if (address.house_number) {
        components.lineAddress1 = `${address.house_number} ${address.road}`;
      }
    }
    
    if (address.suburb) {
      components.lineAddress2 = address.suburb;
    } else if (address.neighbourhood) {
      components.lineAddress2 = address.neighbourhood;
    }

    if (address.city) {
      components.city = address.city;
    } else if (address.town) {
      components.city = address.town;
    } else if (address.village) {
      components.city = address.village;
    }

    if (address.state) {
      components.state = address.state;
    }

    if (address.postcode) {
      components.pincode = address.postcode;
    }

    if (address.amenity) {
      components.landMark = address.amenity;
    } else if (address.landmark) {
      components.landMark = address.landmark;
    }

    return components;
  };

  // Search using Nominatim (OpenStreetMap's geocoding service)
  const searchLocation = async (query) => {
    if (!query) return;
    
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`
      );
      const data = await response.json();
      
      if (data && data.length > 0) {
        const result = data[0];
        const newPosition = [parseFloat(result.lat), parseFloat(result.lon)];
        setPosition(newPosition);
        setAddress(result.display_name);
        
        // Parse address components
        const addressComponents = parseAddressComponents(result);
        
        // Update map view
        if (mapRef.current) {
          mapRef.current.setView(newPosition, 13);
        }

        // Return address components for selection
        return {
          ...addressComponents,
          lat: result.lat,
          lon: result.lon
        };
      }
    } catch (error) {
      console.error('Error searching location:', error);
    }
    return null;
  };

  const MapClickHandler = ({ setPosition, reverseGeocode }) => {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setPosition([lat, lng]);
        reverseGeocode(lat, lng);
      }
    });
    return null;
  };

  // Get address from coordinates
  const reverseGeocode = async (lat, lng) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`
      );
      const data = await response.json();
      
      if (data) {
        setAddress(data.display_name);
        
        // Parse address components
        const addressComponents = parseAddressComponents(data);
        
        return {
          ...addressComponents,
          lat: lat.toString(),
          lon: lng.toString()
        };
      }
    } catch (error) {
      console.error('Error reverse geocoding:', error);
    }
    return null;
  };

  const handleSelectLocation = async () => {
    let locationData = {
      lat: position[0].toString(),
      lon: position[1].toString(),
      fullAddress: address
    };

    // If we have a search query, use the search result data
    if (searchQuery) {
      const searchData = await searchLocation(searchQuery);
      if (searchData) {
        locationData = { ...locationData, ...searchData };
      }
    } else {
      // Otherwise, reverse geocode the current position
      const reverseData = await reverseGeocode(position[0], position[1]);
      if (reverseData) {
        locationData = { ...locationData, ...reverseData };
      }
    }

    onLocationSelect(locationData);
  };

  const handleSearchAndSelect = async () => {
    const locationData = await searchLocation(searchQuery);
    if (locationData) {
      onLocationSelect(locationData);
    }
  };

  return (
    <PopupModal title='Select Location' onClose={onClose} buttons={[{label:"Cancel",type:"secondary",onClick:onClose},{label:"Select Location",type:"primary",onClick:handleSelectLocation}]}>
      <div className="space-y-4">
        {/* Search Input */}
        <div>
          <div className="flex gap-2">
            <Input
              
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter address, city, or place..."
              onKeyPress={(e) => e.key === 'Enter' && handleSearchAndSelect()}
            />
            <Button
              iconType={"search"}
              onClick={handleSearchAndSelect}
            >
              Search
            </Button>
          </div>
        </div>

        {/* Map */}
        <div className="border rounded-lg overflow-hidden">
          <MapContainer
            center={position}
            zoom={13}
            style={{ height: "400px", width: "100%" }}
            ref={mapRef}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            <MapClickHandler
              setPosition={setPosition}
              reverseGeocode={reverseGeocode}
            />

            <Marker position={position}>
              <Popup>{address || "Selected location"}</Popup>
            </Marker>
          </MapContainer>
        </div>

        {/* Selected Location Info */}
        {address && (
          <div className="p-3 bg-gray-50 rounded-md">
            <p className="font-medium">Selected Location:</p>
            <p className="text-sm">{address}</p>
            <p className="text-xs text-gray-600 mt-1">
              Coordinates: {position[0].toFixed(6)}, {position[1].toFixed(6)}
            </p>
          </div>
        )}

        {/* Action Buttons */}
      
      </div>
    </PopupModal>
  );
};

export default LocationPicker;
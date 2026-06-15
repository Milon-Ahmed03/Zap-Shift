import React from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useLoaderData } from 'react-router';

const Coverage = () => {
  const position = [25.331490, 89.733660]
  const serviceData = useLoaderData()
  console.log(serviceData)
  return (
    <div className='space-y-8'>
      <h1 className='text-5xl text-secondary'>We are available in 64 districts</h1>
      <div>
        <form><label className="input">
          <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" required placeholder="Search" />
        </label></form>
      </div>
      {/* map */}


      <div className='border h-150'>
        <MapContainer
          center={position} zoom={8}
          scrollWheelZoom={false}
          className='h-200'
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {
            serviceData.map(center => <Marker
              position={[center.latitude, center.longitude]}>
              <Popup>
                <strong>{center.city}</strong> <br /> {center.covered_area.join(', ')}
              </Popup>
            </Marker>)
          }

        </MapContainer>
      </div>
    </div>
  );
};

export default Coverage;
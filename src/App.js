import React, { useState } from "react";
import { GoogleMap, LoadScript, Polyline } from "@react-google-maps/api";
import axios from "axios";

const containerStyle = {
  width: "100vw",
  height: "100vh"
};

const center = {
  lat: 36.778259,
  lng: -119.417931
};

function App() {
  const [polylinePath, setPolylinePath] = useState([]);

  const fetchTrip = async () => {
    const res = await axios.post("http://localhost:5100/api/trips", {
      creatorId: "user1",
      destinationLat: 34.052235,
      destinationLong: -118.243683,
      stops: [{ lat: 36.778259, lng: -119.417931 }]
    });

    const { polyline } = res.data;
    const decoded = window.google.maps.geometry.encoding.decodePath(polyline);
    setPolylinePath(decoded);
  };

  return (
      <LoadScript googleMapsApiKey="AIzaSyA-M2LdZPd0TS1x4zr3zXldj9XQ3yR-CAE" libraries={["geometry"]}>
        <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={6}>
          <Polyline path={polylinePath} options={{ strokeColor: "#FF0000" }} />
        </GoogleMap>

        <button
            style={{ position: "absolute", top: 10, left: 10, zIndex: 10 }}
            onClick={fetchTrip}
        >
          Fetch Trip
        </button>
      </LoadScript>
  );
}

export default App;

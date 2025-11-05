import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { MapContainer, TileLayer, ZoomControl } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function MapPage() {
  return (
    <div style={{ width: "100%", paddingTop: "20px" }}>
      <MapContainer
        center={[20, 0]}
        zoom={2}
        zoomControl={false}
        style={{ height: "450px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        <ZoomControl position="bottomright" />
      </MapContainer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: "20px" }}>
        <Link
          to="/map"
          style={{
            padding: "10px 16px",
            background: "#007bff",
            color: "white",
            borderRadius: "6px",
            textDecoration: "none",
          }}
        >
          View Map Page
        </Link>
      </div>

      <Routes>
        <Route path="/map" element={<MapPage />} />
      </Routes>
    </BrowserRouter>
  );
}

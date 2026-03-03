
import { useLocation, useNavigate } from "react-router-dom";

export default function SongDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const track = location.state?.track;

  if (!track) {
    return <p style={{ padding: "50px" }}>Song not found.</p>;
  }

  return (
    <div style={{ padding: "50px", fontFamily: "Arial, sans-serif" }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "20px",
          padding: "8px 16px",
          borderRadius: "5px",
          backgroundColor: "#1DB954",
          border: "none",
          cursor: "pointer",
        }}
      >
        ← Back to Playlist
      </button>

      <h1>{track.title}</h1>
      <p>
        <strong>Artist:</strong>{" "}
        <span
          onClick={() => navigate(`/artist/${track.artist}`)}
          style={{ color: "#1DB954", cursor: "pointer" }}
        >
          {track.artist}
        </span>
      </p>
      <p><strong>Album:</strong> {track.album}</p>
      <p><strong>Duration:</strong> {track.duration}</p>
    </div>
  );
}
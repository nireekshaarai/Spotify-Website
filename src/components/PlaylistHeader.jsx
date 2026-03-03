
import albumImage from "../assets/album.jpg";

export default function PlaylistHeader({ playlist }) {
  return (
    <div
      className="playlist-header"
      style={{
        display: "flex",
        flexDirection: "row",
        gap: "20px",
        marginBottom: "40px",
        alignItems: "center",
        flexWrap: "wrap", 
      }}
    >
      <img
        src={albumImage}
        alt="playlist"
        style={{
          width: "200px",
          height: "200px",
          objectFit: "cover",
          borderRadius: "10px",
          flexShrink: 0,
        }}
      />
      <div
        className="playlist-info"
        style={{
          flex: 1,
          minWidth: "200px",
        }}
      >
        <p style={{ fontSize: "12px", letterSpacing: "2px", color: "#aaa" }}>
          PLAYLIST
        </p>
        <h1 style={{ fontSize: "2rem", margin: "10px 0" }}>{playlist.name}</h1>
        <p style={{ fontSize: "14px", color: "#ccc" }}>{playlist.description}</p>
        <p style={{ fontSize: "12px", marginTop: "10px" }}>
          {playlist.tracks.length} songs
        </p>
        <button
          style={{
            marginTop: "15px",
            padding: "10px 25px",
            backgroundColor: "#1DB954",
            border: "none",
            borderRadius: "25px",
            color: "white",
            cursor: "pointer",
          }}
        >
          Play
        </button>
      </div>
    </div>
  );
}
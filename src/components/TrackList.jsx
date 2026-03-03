
import { useNavigate } from "react-router-dom";

export default function TrackList({ tracks }) {
  const navigate = useNavigate();


  const uniqueTracks = Array.from(new Map(tracks.map(t => [t.id, t])).values());

  const handleClick = (track) => {
    navigate(`/song/${track.id}`, { state: { track } });
  };

  return (
    <div className="track-list">
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
        <thead style={{ textAlign: "left", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Artist</th>
            <th>Album</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody>
          {uniqueTracks.map((track, index) => (
            <tr
              key={track.id}
              onClick={() => handleClick(track)}
              style={{ cursor: "pointer", transition: "background 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <td>{index + 1}</td>
              <td>{track.title}</td>
              <td>{track.artist}</td>
              <td>{track.album}</td>
              <td>{track.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
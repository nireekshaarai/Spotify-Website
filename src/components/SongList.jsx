
import { useNavigate } from "react-router-dom";

export default function SongList({ tracks }) {
  const navigate = useNavigate();

  const goToSongDetails = (track) => {
   
    navigate(`/song/${track.id}`, { state: { track } }); 
  };

  return (
    <div className="song-list">
      <h2>Songs</h2>
      <ul>
        {tracks.map((track) => (
          <li key={track.id} onClick={() => goToSongDetails(track)} style={{ cursor: "pointer", marginBottom: "8px" }}>
            {track.title} - {track.artist}
          </li>
        ))}
      </ul>
    </div>
  );
}
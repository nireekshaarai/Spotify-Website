import { useParams, useNavigate } from "react-router-dom";
import playlistData from "../data/playlist.json";
import anirudhImage from "../assets/anirudh.png";
import viratImage from "../assets/virat.png";
import arijitImage from "../assets/arijit.png";
import karanImage from "../assets/karan.png";
import edImage from "../assets/ed.png";
const artistImages = {
    "Anirudh Ravichander": anirudhImage,
    "Virat, Pradeep Solanki": viratImage,
    "Arijit Singh": arijitImage,
    
    "Karan Aujla": karanImage,
    "Ed Sheeran": edImage,
};

export default function ArtistPage() {
    const { name } = useParams();
    const navigate = useNavigate();


    const tracks = playlistData.tracks.filter(
        (track) => track.artist.toLowerCase() === name.toLowerCase()
    );

    const artistImage = artistImages[name];

    if (tracks.length === 0) {
        return <p style={{ padding: "50px" }}>No songs found for {name}</p>;
    }

    return (
        <div style={{ padding: "50px", fontFamily: "Arial, sans-serif" }}>
            {/* Back button */}
            <button
                onClick={() => navigate(-1)}
                style={{
                    marginBottom: "20px",
                    padding: "8px 16px",
                    borderRadius: "5px",
                    backgroundColor: "#1DB954",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                }}
            >
                ← Back
            </button>

            
            <div style={{ display: "flex", gap: "20px", alignItems: "center", marginBottom: "30px" }}>
                <img
                    src={artistImage}
                    alt={name}
                    style={{ width: "200px", height: "200px", borderRadius: "50%", objectFit: "cover" }}
                />
                <h1>{name}</h1>
            </div>

           
            <h2>Songs</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {tracks.map((track) => (
                    <li
                        key={track.id}
                        style={{
                            padding: "10px 0",
                            borderBottom: "1px solid #ccc",
                            cursor: "pointer",
                        }}
                        onClick={() => navigate(`/song/${track.id}`, { state: { track } })}
                    >
                        {track.title} ({track.album}) - {track.duration}
                    </li>
                ))}
            </ul>
        </div>
    );
}
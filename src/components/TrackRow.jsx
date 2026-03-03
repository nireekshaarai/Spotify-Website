
export default function TrackRow({ track, index, onSelect, isSelected }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onClick={() => onSelect(track.id)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "grid",
        gridTemplateColumns: "40px 2fr 2fr 2fr 1fr",
        padding: "10px 15px",
        alignItems: "center",
        backgroundColor: isSelected ? "#282828" : hover ? "#1a1a1a" : "transparent",
        cursor: "pointer",
        color: "white",
      }}
    >
      <span>{index + 1}</span>
      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {track.name}
      </span>
      <span className="artist" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {track.artist}
      </span>
      <span className="album" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {track.album}
      </span>
      <span>{track.duration}</span>

      {/* Responsive for mobile: hide some columns */}
      <style>
        {`
          @media (max-width: 768px) {
            .artist, .album { display: none; }
            div { grid-template-columns: 30px 2fr 1fr; }
          }

          @media (max-width: 480px) {
            div { grid-template-columns: 20px 3fr; }
          }
        `}
      </style>
    </div>
  );
}
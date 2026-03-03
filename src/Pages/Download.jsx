import "./Download.css";

export default function Download() {
  return (
    <div className="download-page">
      <h1>Download Spotify</h1>
      <p>Get Spotify for your device:</p>
      <div className="download-buttons">
        <a href="https://www.spotify.com/download/windows" target="_blank" rel="noreferrer">
          Windows
        </a>
        <a href="https://www.spotify.com/download/mac" target="_blank" rel="noreferrer">
          Mac
        </a>
        <a href="https://www.spotify.com/download/android" target="_blank" rel="noreferrer">
          Android
        </a>
        <a href="https://www.spotify.com/download/ios" target="_blank" rel="noreferrer">
          iOS
        </a>
      </div>
    </div>
  );
}
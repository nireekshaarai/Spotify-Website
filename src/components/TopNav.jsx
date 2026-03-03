
import { useNavigate } from "react-router-dom";

export default function TopNav({ searchText, setSearchText }) {
  const navigate = useNavigate();

  return (
    <div className="top-nav">
      <div className="left">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg"
          alt="Spotify"
          className="logo"
        />
        <input
          type="text"
          placeholder="What do you want to play?"
          className="search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <div className="right">
        
        <span onClick={() => navigate("/premium")}>Premium</span>
      <span onClick={() => navigate("/support")}>Support</span>
      <span onClick={() => navigate("/download")}>Download</span>
       
<button className="login" onClick={() => navigate("/SignUp")}>
          Sign Up
        </button>
        <button className="login" onClick={() => navigate("/login")}>
          Log in
        </button>
      </div>
    </div>
  );
}
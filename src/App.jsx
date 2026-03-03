
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import playlistData from "./data/playlist.json";
import TopNav from "./components/TopNav";
import PlaylistHeader from "./components/PlaylistHeader";
import TrackList from "./components/TrackList";
import EmptyState from "./components/EmptyState";
import Loader from "./components/Loader";
import Login from "./components/Login";
import Password from "./components/PasswordPage";
import PhoneLogin from "./Pages/phoneLogin";
import Premium from "./Pages/Premium";
import Support from "./Pages/support";
import Download from "./Pages/Download";
import SongDetails from "./components/SongDetails";
import ArtistPage from "./components/ArtistPage";
import SignUp from "./components/SignUp";




function Home() {
  const [playlist, setPlaylist] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setPlaylist(playlistData);
      setLoading(false);
    }, 800);
  }, []);

  if (loading) return <Loader />;

  const filteredTracks =
    playlist?.tracks?.filter((track) =>
      track.title.toLowerCase().includes(searchText.toLowerCase())
    ) || [];

  return (
    <div className="app">
      <TopNav searchText={searchText} setSearchText={setSearchText} />

      <div className="content">
        <PlaylistHeader playlist={playlist} />
        {filteredTracks.length > 0 ? (
          <TrackList tracks={filteredTracks} />
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/SignUp" element={<SignUp />} />

        <Route path="/password" element={<Password />} />
        <Route path="/phone" element={<PhoneLogin />} />
        <Route path="/premium" element={<Premium/>} />
       <Route path="/support" element={<Support />} />
       <Route path="/download" element={<Download />} />
       <Route path="/song/:id" element={<SongDetails />} />
       <Route path="/artist/:name" element={<ArtistPage/>} /> 
      </Routes>
    </Router>
  );
}
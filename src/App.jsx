import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import ProfileGrid from "./components/ProfileGrid";
import ProfileDetails from "./components/ProfileDetails";
import { profiles } from "./data/profiles";

function WrappedProfileGrid() {
  const navigate = useNavigate();
  return <ProfileGrid profiles={profiles} onViewProfile={(id) => navigate(`/profile/${id}`)} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/profiles" element={<WrappedProfileGrid />} />
        <Route path="/profile/:id" element={<ProfileDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

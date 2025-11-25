import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
// import Play from "./pages/Play";
// import Home from "./pages/Home";
import Login from "./pages/Login";
import Leaderboard from "./pages/LeaderBoard";
import Upload from "./pages/Upload";
import Actions from "./pages/Actions";
import Rejected from "./pages/Rejected";
import BottomTabs from "./components/BottomTabs";
import FixedGrid from "./components/Test";

const Layout = () => {
  const location = useLocation();
  const hideTabs = location.pathname === "/";

  return !hideTabs && <BottomTabs />;
};

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      {/* <Route path="/home" element={<Home />} /> */}
      {/* <Route path="/play" element={<Play />} /> */}
      <Route path="/leaderboard" element={<Leaderboard />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/actions" element={<Actions />} />
      <Route path="/rejected" element={<Rejected />} />
      <Route path="/test" element={<FixedGrid />} />
    </Routes>

    <Layout />
  </BrowserRouter>
);

export default App;

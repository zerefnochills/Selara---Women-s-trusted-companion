import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Safety from "./pages/Safety.jsx";
import Health from "./pages/Health.jsx";
import Schemes from "./pages/Schemes.jsx";
import Stories from "./pages/Stories.jsx";
import About from "./pages/About.jsx";

function App() {
  return (
    <div className="min-h-screen bg-sireenSoft flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/health" element={<Health />} />
          <Route path="/schemes" element={<Schemes />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <footer className="py-4 text-center text-xs text-gray-500">
        Sireen © {new Date().getFullYear()} – built for WIE-Hackearth 2025
      </footer>
    </div>
  );
}

export default App;


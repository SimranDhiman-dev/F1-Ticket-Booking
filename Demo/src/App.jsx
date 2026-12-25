import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Achievement from "./pages/Achievement";
import Home from "./pages/Home";
import Races from "./pages/Races";
import Booking from "./pages/Booking";
import Confirmation from "./pages/Confirmation";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/races" element={<Races />} />

        <Route path="/achievement" element={<Achievement />} />

        <Route path="/booking/:id" element={<Booking />} />

        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
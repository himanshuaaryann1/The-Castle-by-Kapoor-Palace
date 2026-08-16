import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import DemoTag from "./components/DemoTag";
import ScrollProgress from "./components/ScrollProgress";
import Home from "./pages/Home";
import TheCastle from "./pages/TheCastle";
import GoldenBliss from "./pages/GoldenBliss";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollProgress />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/the-castle" element={<TheCastle />} />
        <Route path="/golden-bliss" element={<GoldenBliss />} />
      </Routes>
      <Footer />
      <WhatsAppFloat />
      <DemoTag />
    </BrowserRouter>
  );
}

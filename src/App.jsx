import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProductGallery from "./components/ProductGallery";
import Footer from "./components/Footer";
import Box from "./components/box";

export default function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <Box />
      <ProductGallery />
      <Footer />
    </div>
  );
}
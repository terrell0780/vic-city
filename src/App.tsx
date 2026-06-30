import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Location from "./components/Location";
import Footer from "./components/Footer";
import ChatBot from "./components/ChatBot";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans antialiased">
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <Reviews />
      <Location />
      <Footer />
      <ChatBot />
    </div>
  );
}

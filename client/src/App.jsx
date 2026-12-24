import { useState } from "react";
import CurtainIntro from "./components/CurtainIntro";
import Hero from "./components/Hero";
import BirthdaySurprise from "./components/BirthdaySurprise";
import GiftModal from "./components/GiftModal";
import MakeAWish from "./components/MakeAWish";
import LoveLetter from "./components/LoveLetter";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [isGiftOpen, setIsGiftOpen] = useState(false);

  return (
    <main className="app">
      <CurtainIntro />
      <Hero />
      <BirthdaySurprise onOpenGift={() => setIsGiftOpen(true)} />
      <MakeAWish />
      <LoveLetter />
      <Footer />
      <GiftModal
        isOpen={isGiftOpen}
        onClose={() => setIsGiftOpen(false)}
      />
    </main>
  );
}

export default App;

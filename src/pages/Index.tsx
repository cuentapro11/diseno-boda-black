import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import CoverScreen from "@/components/CoverScreen";
import HeroSection from "@/components/HeroSection";
import CountdownSection from "@/components/CountdownSection";
import EventsSection from "@/components/EventsSection";
import PhotoCarousel from "@/components/PhotoCarousel";
import GiftsSection from "@/components/GiftsSection";
import GuestsSection from "@/components/GuestsSection";
import SocialSection from "@/components/SocialSection";
import FooterSection from "@/components/FooterSection";
import { Music, VolumeX } from "lucide-react";

// Colores alternados: 0 = gris oscuro, 1 = negro puro
const DARK = "#1c1c1c";
const BLACK = "#000000";
const sectionColor = (index: number) => index % 2 === 0 ? DARK : BLACK;

const Index = () => {
  const [entered, setEntered] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const params = new URLSearchParams(window.location.search);
  const hasGuests = !!params.get("nombres");

  // Sin invitados: Conteo=gris, Events=negro, Carrusel=gris, Regalos=negro, Social=gris, Footer=negro
  // Con invitados: Conteo=gris, Invitados=negro, Events=gris, Carrusel=negro, Regalos=gris, Social=negro, Footer=gris
  const sections = hasGuests
    ? [DARK, BLACK, DARK, BLACK, DARK, BLACK, DARK]   // con invitados: 7 secciones
    : [DARK, BLACK, BLACK, DARK, BLACK, DARK, BLACK]; // sin invitados: 7 secciones (guests no aparece)

  const [countdownColor, guestsColor, eventsColor, carouselColor, giftsColor, socialColor, footerColor] = sections;

  const handleEnter = (withMusic: boolean) => {
    setEntered(true);
    setMusicOn(withMusic);
  };

  useEffect(() => {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [musicOn]);

  useEffect(() => {
    if (!entered) return;
    const handleVisibilityChange = () => {
      if (!audioRef.current) return;
      if (document.hidden) {
        audioRef.current.pause();
      } else if (musicOn) {
        audioRef.current.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [entered, musicOn]);

  return (
    <div className="min-h-screen bg-black">
      <audio ref={audioRef} src="/audio/background-music.mp3" loop preload="auto" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <HeroSection />
        <CountdownSection color={countdownColor} />
        <GuestsSection color={guestsColor} />
        <EventsSection color={eventsColor} />
        <PhotoCarousel color={carouselColor} />
        <GiftsSection color={giftsColor} />
        <SocialSection color={socialColor} />
        <FooterSection color={footerColor} />
      </motion.div>

      {entered && (
        <button
          onClick={() => setMusicOn(!musicOn)}
          className="fixed top-4 right-4 z-40 w-11 h-11 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
          style={{ background: "rgba(196,169,106,0.15)", border: "1.5px solid #c4a96a" }}
          aria-label="Toggle music"
        >
          {musicOn
            ? <Music className="w-4 h-4" style={{ color: "#b8821a" }} />
            : <VolumeX className="w-4 h-4" style={{ color: "#b8821a" }} />
          }
        </button>
      )}

      {!entered && <CoverScreen onEnter={handleEnter} />}
    </div>
  );
};

export default Index;

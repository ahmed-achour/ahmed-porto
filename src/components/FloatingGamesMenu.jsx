import React, { useState, useRef, useEffect } from "react";
import GameModal from "./GameModal";
import clsx from "clsx";

const FloatingGamesMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedGame, setSelectedGame] = useState(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef(null);
  // State for toggling audio and visual indicator
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);

  // Refs for audio and navigation container
  const audioElementRef = useRef(null);
  const navContainerRef = useRef(null);

  const games = [
    {
      id: 1,
      name: "Bubble Popper",
      description: "Pop floating bubbles for instant calm",
      icon: "🫧",
      color: "from-cyan-400 to-blue-500",
    },
    {
      id: 2,
      name: "Zen Garden",
      description: "Drag to rake calming sand patterns",
      icon: "🏞️",
      color: "from-amber-400 to-yellow-600",
    },
    {
      id: 3,
      name: "Stress Ball",
      description: "Squeeze & watch stress fly away",
      icon: "🟢",
      color: "from-emerald-400 to-teal-500",
    },
  ];

  useEffect(() => {
    const handleOpenGames = () => {
      setIsMenuOpen(true);
    };

    document.addEventListener("openGamesMenu", handleOpenGames);

    return () => {
      document.removeEventListener("openGamesMenu", handleOpenGames);
    };
  }, []);

  // Initialize audio element
  useEffect(() => {
    audioElementRef.current = new Audio(`${import.meta.env.BASE_URL}/assets/music/music.mp3`);
    audioElementRef.current.volume = 1;
    audioElementRef.current.loop = true; // Optional: loop the music
    
    return () => {
      if (audioElementRef.current) {
        audioElementRef.current.pause();
        audioElementRef.current = null;
      }
    };
  }, []);

  const openGamesMenu = () => {
    setIsMenuOpen(true);
  };

  const openGame = (gameId) => {
    setSelectedGame(gameId);
    setIsMenuOpen(false);
  };

  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
    
    // Use the audioElementRef instead of creating a new audio
    if (audioElementRef.current) {
      if (!isAudioPlaying) {
        audioElementRef.current.play().catch((error) => {
          console.error("Audio playback failed:", error);
        });
      } else {
        audioElementRef.current.pause();
      }
    }
  };

  // Remove the old useEffect that was causing issues
  // The toggle function now directly controls playback

  return (
    <>
      {/* Games Menu Popup */}
      {isMenuOpen && (
        <div className="fixed bottom-28 right-8 z-[10000] w-80 rounded-3xl bg-white shadow-2xl dark:bg-gray-900 p-5 border border-gray-200 dark:border-gray-700">
          <div className="mb-5 text-center">
            <h3 className="text-2xl font-semibold tracking-tight">
              Pick a game to relax
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Quick stress relief
            </p>
          </div>

          <div className="space-y-3">
            {games.map((game) => (
              <button
                key={game.id}
                onClick={() => openGame(game.id)}
                className={`w-full flex items-center gap-4 rounded-2xl p-4 text-left transition-all hover:scale-[1.02] active:scale-95 bg-gradient-to-r ${game.color} text-white`}
              >
                <span className="text-5xl drop-shadow-md">{game.icon}</span>
                <div>
                  <div className="font-semibold text-lg">{game.name}</div>
                  <div className="text-sm opacity-90">{game.description}</div>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsMenuOpen(false)}
            className="mt-6 w-full py-3 text-sm font-medium text-gray-400 hover:text-gray-500 transition-colors"
          >
            Close
          </button>
        </div>
      )}

      {/* Game Modal */}
      {selectedGame && (
        <GameModal
          gameId={selectedGame}
          onClose={() => setSelectedGame(null)}
        />
      )}

      {/* Global Music Toggle Button */}
      <button
        onClick={toggleAudioIndicator}
        className="ml-10 flex items-center space-x-0.5 fixed top-10 right-40 z-[10000] bg-black p-3 rounded-full shadow-lg"
      >
        {[1, 2, 3, 4].map((bar) => (
          <div
            key={bar}
            className={clsx("indicator-line", {
              active: isIndicatorActive,
            })}
            style={{
              animationDelay: `${bar * 0.1}s`,
            }}
          />
        ))}
      </button>
    </>
  );
};

export default FloatingGamesMenu;
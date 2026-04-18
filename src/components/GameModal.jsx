import React from "react";
import BubblePopper from "../games/BubblePopper";
import ZenGarden from "../games/ZenGarden";
import StressBall from "../games/StressBall";

const GameModal = ({ gameId, onClose }) => {
  const renderGame = () => {
    switch (gameId) {
      case 1:
        return <BubblePopper />;
      case 2:
        return <ZenGarden />;
      case 3:
        return <StressBall />;
      default:
        return <div className="text-center py-20 text-2xl">Game not found 😢</div>;
    }
  };

  return (
    <div className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/70 p-4">
      <div className="max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-gray-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-8 py-5">
          <h2 className="text-3xl font-semibold">Relax • Play • Reset</h2>
          <button
            onClick={onClose}
            className="text-4xl leading-none text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Game area */}
        <div className="p-8">{renderGame()}</div>
      </div>
    </div>
  );
};

export default GameModal;
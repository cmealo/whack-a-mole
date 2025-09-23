import { createContext, useContext, useState } from "react";

const GameContext = createContext(null);
export const useGame = () => useContext(GameContext);

export function GameProvider({ children }) {
  const HOLES = 9; // 3x3
  const [screen, setScreen] = useState("welcome"); // "welcome" | "playing"
  const [score, setScore] = useState(0);
  const [moleIndex, setMoleIndex] = useState(() =>
    Math.floor(Math.random() * HOLES)
  );

  const randomIndex = () => Math.floor(Math.random() * HOLES);

  function startGame() {
    setScore(0);
    setMoleIndex(randomIndex());
    setScreen("playing");
  }

  function whackMole() {
    setScore((s) => s + 1);
    setMoleIndex(randomIndex()); // OK if lands in same hole
  }

  function restart() {
    setScreen("welcome");
  }

  const value = {
    HOLES,
    screen,
    score,
    moleIndex,
    startGame,
    whackMole,
    restart,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

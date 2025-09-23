import { GameProvider, useGame } from "./GameContext";
import Welcome from "./components/Welcome";
import Board from "./components/Board";
import "./index.css";

function Screens() {
  const { screen } = useGame();
  return screen === "welcome" ? <Welcome /> : <Board />;
}

export default function App() {
  return (
    <GameProvider>
      <Screens />
    </GameProvider>
  );
}

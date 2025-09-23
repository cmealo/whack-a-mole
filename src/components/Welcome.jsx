import { useGame } from "../GameContext";

export default function Welcome() {
  const { startGame } = useGame();

  return (
    <div className="welcome">
      <h1>Whack a Mole</h1>
      <p>
        Click <strong>Play</strong> to start. Whack the mole to score points.
        Click <strong>Restart</strong> anytime to come back here.
      </p>
      <button onClick={startGame}>Play</button>
    </div>
  );
}

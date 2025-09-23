import { useGame } from "../GameContext";

export default function Board() {
  const { HOLES, score, moleIndex, whackMole, restart } = useGame();

  return (
    <div className="board">
      <h1>Whack a Mole</h1>

      <div className="toolbar">
        <div className="score">Score: {score}</div>
        <button onClick={restart}>Restart</button>
      </div>

      <div className="grid">
        {Array.from({ length: HOLES }).map((_, i) => {
          const isMole = i === moleIndex;
          return (
            <button
              key={i}
              className={`hole${isMole ? " mole" : ""}`}
              onClick={isMole ? whackMole : undefined}
              aria-label={isMole ? "Mole" : "Empty hole"}
            />
          );
        })}
      </div>
    </div>
  );
}

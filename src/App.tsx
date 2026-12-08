import { firstPuzzle } from "./puzzles";
import "./App.css";
import { useState } from "react";

function App() {
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [feedback, setFeedback] = useState("");
  const [gameStatus, setGameStatus] = useState<"playing" | "won" | "lost">(
    "playing",
  );

  const currentStage = firstPuzzle.stages[0];

  const correctedCode =
    currentStage.type === "find-bug"
      ? currentStage.code.map((line, index) => {
          if (index + 1 === currentStage.correctAnswer) {
            return currentStage.correctCode;
          }
          return line;
        })
      : currentStage.code;

  function checkAnswer() {
    if (gameStatus !== "playing") return;
    if (selectedLine === null) {
      setFeedback("Please select a line first.");
      return;
    }
    if (
      currentStage.type === "find-bug" &&
      selectedLine === currentStage.correctAnswer
    ) {
      setGameStatus("won");
      setFeedback("Correct! You found the bug.");
    } else {
      const remaining = attemptsLeft - 1;
      setAttemptsLeft(remaining);

      if (remaining === 0) {
        setGameStatus("lost");
        setFeedback(
          `Game over! The correct line was ${currentStage.type === "find-bug" ? currentStage.correctAnswer : "unknown"}.`,
        );
      } else {
        setFeedback("Not quite! Try again.");
      }
    }
  }

  function handleLineSelect(lineNumber: number) {
    if (gameStatus !== "playing") return;

    setSelectedLine(lineNumber);
    setFeedback("");
  }

  return (
    <main className="min-h-screen bg-[#0F172A] text-white">
      <nav>
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <h1 className="text-2xl font-bold">BugDaily</h1>
          <div className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2">
            <span>🔥</span>
            <span>0 day streak</span>
          </div>
        </div>
      </nav>
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <div className="text-sm font-semibold tracking-widest text-purple-400">
          THE DAILY DEBUGGING CHALLENGE
        </div>
        <h2 className="text-5xl font-bold mt-6">Become a better debugger.</h2>
        <p className="text-lg text-slate-400 mt-6">
          One bug. Two minutes. Every day. Sharpen your coding instincts with a
          new challenge every day.
        </p>
        <button
          type="button"
          className="bg-purple-600 hover:bg-purple-500 rounded-xl px-6 py-3 mt-8"
        >
          Play Today's Challenge
        </button>
      </section>
      <section>
        <div className="mx-auto max-w-3xl px-6 pb-24">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm font-semibold tracking-widest text-purple-400">
              TODAY'S CHALLENGE
            </p>
            <h3 className="mt-3 text-2xl font-bold">
              {firstPuzzle.stages[0].question}
            </h3>
            <div className="mt-6 rounded-xl bg-[#0B1120] p-6 text-left">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-slate-400">
                  {firstPuzzle.language}
                </span>
                <span className="text-sm text-slate-500">
                  {firstPuzzle.stages[0].type}
                </span>
              </div>
              <div className="font-mono text-sm">
                {firstPuzzle.stages[0].code.map((codeLine, index) => {
                  const lineNumber = index + 1;

                  return (
                    <div
                      key={lineNumber}
                      className={`flex min-h-6 ${selectedLine === lineNumber ? "bg-purple-500/10" : ""}`}
                    >
                      <button
                        type="button"
                        onClick={() => handleLineSelect(lineNumber)}
                        className="w-8 shrink-0 text-right text-slate-600 hover:text-purple-400 disabled:cursor-not-allowed disabled:opacity-40"
                        disabled={gameStatus !== "playing"}
                      >
                        {lineNumber}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLineSelect(lineNumber)}
                        className="ml-4 flex-1 whitespace-pre text-left text-slate-300 disabled:cursor-not-allowed disabled:opacity-40"
                        disabled={gameStatus !== "playing"}
                      >
                        {codeLine || " "}
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 flex items-center justify-between">
                <p className="text-sm text-slate-400">
                  Attempts left: {attemptsLeft}
                </p>
                <button
                  type="button"
                  onClick={checkAnswer}
                  className="rounded-xl bg-purple-600 px-6 py-3 hover:bg-purple-500"
                  disabled={gameStatus !== "playing"}
                >
                  Submit Answer
                </button>
              </div>
            </div>
            {gameStatus !== "playing" && (
              <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-5">
                <h4 className="text-lg font-bold">Solution</h4>

                <p className="mt-3 text-sm text-slate-400">Correct code:</p>
                <div className="mt-2 block rounded-lg bg-[#0F172A] p-3 font-mono text-purple-300">
                  {correctedCode.map((line, index) => (
                    <div key={index}>{line || " "}</div>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-300">
                  {firstPuzzle.stages[0].explanation}
                </p>
              </div>
            )}
          </div>
        </div>

        {feedback && <p className="mt-4 text-sm text-purple-400">{feedback}</p>}
      </section>
    </main>
  );
}

export default App;

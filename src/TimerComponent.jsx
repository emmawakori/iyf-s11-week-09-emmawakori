import { useState, useEffect, useRef } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    // Cleanup: clears the interval when isRunning changes or component unmounts
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8 max-w-sm mx-auto">
      <div className="text-5xl font-mono tabular-nums tracking-wider">
        {formatTime(seconds)}
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleStart}
          disabled={isRunning}
          className="px-4 py-2 rounded-lg bg-green-600 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-green-700 transition"
        >
          Start
        </button>
        <button
          onClick={handleStop}
          disabled={!isRunning}
          className="px-4 py-2 rounded-lg bg-amber-600 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-amber-700 transition"
        >
          Stop
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-lg bg-gray-600 text-white hover:bg-gray-700 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
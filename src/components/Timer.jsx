import React, { useEffect, useRef, useState } from 'react'

const Timer = () => {
  const [timerValue, setTimerValue] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);
  const [activeButton, setActiveButton] = useState("focus");
  const [focusCount, setFocusCount] = useState(0);

  const handleAddTime = (t) => {
    setTimerValue(timerValue + (t * 60));
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  const handleTimer = () => {
    setIsRunning(true);
  }

  const handleResetTimer = () => {
    if (activeButton === "focus") {
      setTimerValue(1500);
    } else if (activeButton === "sbreak") {
      setTimerValue(300);
    } else {
      setTimerValue(900);
    }
  }

  const switchSession = () => {
    setIsRunning(false);

    setTimeout(() => {
      if (activeButton === "focus") {
        const newCount = focusCount + 1;
        setFocusCount(newCount);

        if (newCount % 4 === 0) {
          setActiveButton("lbreak");
          setTimerValue(1500);
        } else {
          setActiveButton("sbreak");
          setTimerValue(300);
        }
      } else {
        setActiveButton("focus");
        setTimerValue(900);
      }

      setIsRunning(true);
    }, 0);
  };

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setTimerValue(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          switchSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  return (
    <div className='rounded-3xl flex flex-col items-center justify-between py-14'>
      <div className="flex gap-3">
        <button
          className={`px-5 py-2 rounded-xl font-medium ${
            activeButton === 'focus'
              ? 'bg-white text-black'
              : 'bg-white/20 text-white hover:bg-white/30'
          }`}
          onClick={() => { setTimerValue(1500); setActiveButton("focus"); }}
        >
          Focus
        </button>

        <button
          className={`px-5 py-2 rounded-xl font-medium ${
            activeButton === 'sbreak'
              ? 'bg-white text-black'
              : 'bg-white/20 text-white hover:bg-white/30'
          }`}
          onClick={() => { setTimerValue(300); setActiveButton("sbreak"); }}
        >
          Short Break
        </button>

        <button
          className={`px-5 py-2 rounded-xl font-medium ${
            activeButton === 'lbreak'
              ? 'bg-white text-black'
              : 'bg-white/20 text-white hover:bg-white/30'
          }`}
          onClick={() => { setTimerValue(900); setActiveButton("lbreak"); }}
        >
          Long Break
        </button>
      </div>

      <p className="text-7xl font-extrabold text-white tracking-widest my-3">
        {formatTime(timerValue)}
      </p>

      <div className="flex gap-4 my-2">
        {[25, 15, 10, 5].map((t) => (
          <button
            key={t}
            className="px-4 py-2 rounded-xl bg-white/20 text-white hover:bg-white/30 transition"
            onClick={() => handleAddTime(t)}
          >
            +{t} min
          </button>
        ))}
      </div>

      {!isRunning && (
        <button
          className="px-12 py-4 rounded-2xl bg-emerald-500 text-white text-lg font-semibold hover:bg-emerald-600 transition"
          onClick={handleTimer}
        >
          Start
        </button>
      )}

      {isRunning && (
        <div className="flex gap-3">
          <button
            className="px-12 py-4 rounded-2xl bg-emerald-500 text-white text-lg font-semibold hover:bg-emerald-600 transition"
            onClick={() => setIsRunning(false)}
          >
            Pause
          </button>

          <button
            className="px-12 py-4 rounded-2xl bg-emerald-500 text-white text-lg font-semibold hover:bg-emerald-600 transition"
            onClick={handleResetTimer}
          >
            Restart
          </button>
        </div>
      )}
    </div>
  )
}

export default Timer;

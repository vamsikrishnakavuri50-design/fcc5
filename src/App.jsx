import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {

  const [breakLength, setBreakLength] = useState(5);
  const [sessionLength, setSessionLength] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [label, setLabel] = useState("Session");

  const timerRef = useRef(null);
  const beepRef = useRef(null);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return (
      String(minutes).padStart(2, "0") +
      ":" +
      String(seconds).padStart(2, "0")
    );
  };

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {

          if (prev === 0) {

            beepRef.current.play();

            if (label === "Session") {
              setLabel("Break");
              return breakLength * 60;
            } else {
              setLabel("Session");
              return sessionLength * 60;
            }

          }

          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timerRef.current);
  }, [running, label, breakLength, sessionLength]);

  const startStop = () => {
    setRunning(!running);
  };

  const reset = () => {

    clearInterval(timerRef.current);

    setBreakLength(5);
    setSessionLength(25);
    setTimeLeft(25 * 60);
    setRunning(false);
    setLabel("Session");

    beepRef.current.pause();
    beepRef.current.currentTime = 0;
  };

  const changeBreak = (amount) => {
    if (running) return;
    const newValue = breakLength + amount;
    if (newValue > 0 && newValue <= 60) {
      setBreakLength(newValue);
    }
  };

  const changeSession = (amount) => {
    if (running) return;
    const newValue = sessionLength + amount;

    if (newValue > 0 && newValue <= 60) {
      setSessionLength(newValue);
      setTimeLeft(newValue * 60);
    }
  };

  return (
    <div className="clock">

      <h1>25 + 5 Clock</h1>

      <div className="controls">

        <div>
          <h2 id="break-label">Break Length</h2>

          <button id="break-decrement" onClick={() => changeBreak(-1)}>-</button>
          <span id="break-length">{breakLength}</span>
          <button id="break-increment" onClick={() => changeBreak(1)}>+</button>
        </div>

        <div>
          <h2 id="session-label">Session Length</h2>

          <button id="session-decrement" onClick={() => changeSession(-1)}>-</button>
          <span id="session-length">{sessionLength}</span>
          <button id="session-increment" onClick={() => changeSession(1)}>+</button>
        </div>

      </div>

      <div className="timer">

        <h2 id="timer-label">{label}</h2>

        <div id="time-left">
          {formatTime(timeLeft)}
        </div>

      </div>

      <div className="buttons">

        <button id="start_stop" onClick={startStop}>
          Start / Stop
        </button>

        <button id="reset" onClick={reset}>
          Reset
        </button>

      </div>

      <audio
        id="beep"
        ref={beepRef}
        src="https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
      />

    </div>
  );
}

export default App;
import { useState } from "react";
import "./App.css";

function WorkoutForm({
  exercise,
  duration,
  caloriesPerMinute,
  setExercise,
  setDuration,
  setCaloriesPerMinute,
  clearLog,
}) {
  return (
    <div className="card">
      <h3>Workout Details</h3>

      <label>Exercise Name</label>
      <input
        type="text"
        placeholder="e.g. Running, Cycling"
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
      />

      <label>Duration (Minutes)</label>
      <input
        type="number"
        placeholder="Enter duration in minutes"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <label>Calories Per Minute</label>
      <input
        type="number"
        placeholder="Enter calories per minute"
        value={caloriesPerMinute}
        onChange={(e) => setCaloriesPerMinute(e.target.value)}
      />

      <button onClick={clearLog}>Clear Log</button>
    </div>
  );
}

function BurnSummary({ exercise, duration, caloriesPerMinute, totalBurn }) {
  return (
    <div className="card summary">
      <h3>Workout Summary</h3>

      {exercise ? (
        <>
          <p className="exercise">
            {exercise}
            <span className="formula">
              {duration} × {caloriesPerMinute}
            </span>
          </p>
          <p className="total">
            Total Burn: {totalBurn.toFixed(2)} cal
          </p>
        </>
      ) : (
        <p className="total">Total Burn: 0.00 cal</p>
      )}
    </div>
  );
}

function App() {
  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [caloriesPerMinute, setCaloriesPerMinute] = useState("");

  const totalBurn =
    duration && caloriesPerMinute
      ? duration * caloriesPerMinute
      : 0;

  const clearLog = () => {
    setExercise("");
    setDuration("");
    setCaloriesPerMinute("");
  };

  return (
    <div className="container">
      <h1>Workout Tracker</h1>

      <div className="cards">
        <WorkoutForm
          exercise={exercise}
          duration={duration}
          caloriesPerMinute={caloriesPerMinute}
          setExercise={setExercise}
          setDuration={setDuration}
          setCaloriesPerMinute={setCaloriesPerMinute}
          clearLog={clearLog}
        />

        <BurnSummary
          exercise={exercise}
          duration={duration}
          caloriesPerMinute={caloriesPerMinute}
          totalBurn={totalBurn}
        />
      </div>
    </div>
  );
}

export default App;


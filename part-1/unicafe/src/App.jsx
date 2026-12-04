import { useState } from "react";
import Button from "./Button";
import Stat from "./Stat";

function App() {

  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  function handleGoodClick() {
    setGood(prev => prev + 1);
  }

  function handleNeutralClick() {
    setNeutral(prev => prev + 1);
  }

  function handleBadClick() {
    setBad(prev => prev + 1);
  }

  const all = good + bad + neutral;
  const average = (good - bad) / all || 0;
  console.log(average);
  const positive = (good / all) * 100 || 0;

  return (
    <main>
      <div className="feedback-container">
        <div className="feedback-header">
          <h2>Give Feedback</h2>
        </div>
        <div className="feedback-body">
            <Button onClick={handleGoodClick} text={'Good'} />
            <Button onClick={handleNeutralClick} text={'Neutral'} />
            <Button onClick={handleBadClick} text={'Bad'} />
        </div>
      </div>
      <div className="statistics-container">
        <div className="statistics-header">
          <h2>Statistics</h2>
        </div>
        <div className="statistics-body">
            <Stat label={'Good'} data={good} />
            <Stat label={'Neutral'} data={neutral} />
            <Stat label={'Bad'} data={bad} />
            <Stat label={'All'} data={all} />
            <Stat label={'Average'} data={average} />
            <Stat label={'Positive'} data={positive} detail={'%'} />
        </div>
      </div>
    </main>
  );
}

export default App

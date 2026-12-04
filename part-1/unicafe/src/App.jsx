import { useState } from "react";
import Button from "./Button";
import Statistics from "./Statistics";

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
      <Statistics good={good} bad={bad} neutral={neutral} all={all} average={average} positive={positive} />
    </main>
  );
}

export default App

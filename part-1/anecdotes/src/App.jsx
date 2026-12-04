import { useState } from "react"

function App() {
  
  
  const anectodes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ];
  
  
  function generateRandomIndex() {
    const index = Math.floor(Math.random() * anectodes.length);
    
    return index;
  }

  const [selected, setSelected] = useState(() => generateRandomIndex());
  const [votes, setVotes] = useState(() => Array(anectodes.length).fill(0));
  const [favIndex, setFavIndex] = useState(null);

  function handleNext() {
    const newIndex = generateRandomIndex();
    setSelected(newIndex);
  }

  function handleVote() {
    const copyVotes = [...votes];
    copyVotes[selected] += 1;
    setVotes(copyVotes);
    setFavIndex(() => {
      const favIndex = copyVotes.indexOf(Math.max(...copyVotes));
      return favIndex;
    })
  }

  return (
    <div className="app-container">
      <div className="anecdote-container">
        {anectodes[selected]}
      </div>
      <div className="anecdote-actions">
        <button className="anecdote-next-button" onClick={handleNext}>Next Anexdote</button>
        <button className="anecdote-vote-button" onClick={handleVote}>Vote</button>
      </div>
      {
        favIndex !== null ?
        <div className="fav-container">
          <h3>Most voted</h3>
          <div className="fav-body">
            {anectodes[favIndex]}
          </div>
        </div>
        : null
      }
    </div>
  )
}

export default App

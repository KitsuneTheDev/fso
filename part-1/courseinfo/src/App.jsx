const Hello = (props) => {
  console.log(props);
  return(
    <div>
      <p>Hello {props.name}, you are {props.age} years old</p>
    </div>
  );
}

const App = () => {
  const friends = [{name: 'Cem', age: 31}, {name: 'Şinasi', age: 31}];
  return(
    <div>
      <h1>Greetings</h1>
      <Hello name='Kitsu' age={32} />
      <h2>Friends</h2>
      {friends.map((friend) => {
        return(
          <div key={friend.name} style={{display: 'flex', justifyContent: 'space-between', width: '80px'}}>
            <p>{friend.name}</p>
            <p>{friend.age}</p>
          </ div>
        );
      })}
    </div>
  );
}

export default App;
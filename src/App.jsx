import { useState } from 'react';
import './App.css';

function App() {
  // Step 1: Set up state
  const [count, setCount] = useState(0); // count starts at 0

  // Step 2: Functions to change the count
  const increaseCount = () => {
    setCount(count + 1);
  };

  const decreaseCount = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  // Step 3: Display the count and buttons
  return (
    <div className="counter-container">
      <h1>Click Counter App</h1>
      <h2>Count: {count}</h2>

      <div className="button-group">
        <button onClick={increaseCount}>Increase</button>
        <button onClick={decreaseCount}>Decrease</button>
      </div>

      {count === 10 && <p className="limit-msg">You've reached the limit!</p>}
    </div>
  );
}

export default App;
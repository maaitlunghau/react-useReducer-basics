import { useState } from 'react';
import './App.css';

// useState
// 1. Init state: 0
// 2. Actions: Up (state + 1) / Down (state - 1)

// useReducer
// 1. Init state: 0
// 2. Actions: Up (state + 1) / Down (state - 1)
// 3. Reducer
// 4. Dispatch


function App() {
  const [count, setCount] = useState(0);

  const handleUpCount = () => {
    setCount(count + 1);
  }

  const handleDownCount = () => {
    setCount(count - 1);
  }

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleDownCount}>
        Down
      </button>
      <button onClick={handleUpCount}>
        Up
      </button>
    </div>
  );
}

export default App;

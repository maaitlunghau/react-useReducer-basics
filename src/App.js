import { useReducer } from 'react';
import './App.css';
import Practice from './practice';

// useState
// 1. Init state: 0
// 2. Actions: Up (state + 1) / Down (state - 1)

// useReducer
// 1. Init state: 0
// 2. Actions: Up (state + 1) / Down (state - 1)
// 3. Reducer
// 4. Dispatch

// Init state
const initState = 0;

// Actions
const UP_ACTION = "up"
const DOWN_ACTION = "down"

// Reducer
const reducer = (state, action) => {
  console.log("Reducer running....");

  switch (action) {
    case UP_ACTION:
      return state + 1;
    case DOWN_ACTION:
      return state - 1;
    default:
      throw new Error('❌ Invalid action.')
  }
}


function App() {
  const [count, dispatch] = useReducer(reducer, initState);

  const handleUpCount = () => {
    dispatch(UP_ACTION)
  }

  const handleDownCount = () => {
    dispatch(DOWN_ACTION)
  }

  return (
    <div>
      <h1
        className={count === 0
          ? ""
          : count > 0
            ? "positive"
            : "negative"
        }
      >
        {count}
      </h1>
      <button onClick={handleDownCount}>
        Down
      </button>
      <button onClick={handleUpCount}>
        Up
      </button>

      {/* Practice */}
      <hr style={{ "marginTop": 50 }} />
      <Practice />
    </div >
  );
}

export default App;

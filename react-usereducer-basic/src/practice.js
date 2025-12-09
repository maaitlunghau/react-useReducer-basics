
// useReducer
// 1. Init state
// 2. Actions (Increase: state + 2 / Decrease: state - 2)
// 3. Reducer
// 4. Dispatch

import { useReducer } from "react";
import './App.css'

const initState = 0;

const INCREASE = "increase"
const DECREASE = "decrease"
const RESET = "reset"

const reducer = (state, action) => {
    console.log("Reducer function running...");

    switch (action) {
        case INCREASE:
            return state + 2;
        case DECREASE:
            return state - 2;
        case RESET:
            return 0;
        default:
            throw new Error("❌ Invalid action.")
    }
}

const Practice = () => {
    const [number, dispatch] = useReducer(reducer, initState);

    // functions to call dispatch
    const increase = () => {
        dispatch(INCREASE);
    }

    const decrease = () => {
        dispatch(DECREASE);
    }

    const reset = () => {
        dispatch(RESET);
    }

    return (
        <div>
            <h1>Practice useReducer() in React</h1>

            <span
                style={{
                    fontSize: 30,
                    fontWeight: "bold"
                }}
                className={number === 0
                    ? ""
                    : number > 0
                        ? "positive"
                        : "negative"
                }
            >
                {number}
            </span>

            <div>
                <button onClick={increase}>
                    Increase
                </button>
                <button onClick={decrease}>
                    Decrease
                </button>
                <button onClick={reset}>
                    Reset
                </button>
            </div>
        </div>
    )
}

export default Practice;
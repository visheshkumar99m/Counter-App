import React, { useReducer } from "react";
import Reducer from "./reducer";

export default function Counter() {
  const initialState = {
    count: 0,
  };

  const [state, dispatch] = useReducer(Reducer, initialState);

  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center bg-light">
      <div
        className="card shadow border-5 border-primary p-4 text-center"
        style={{ width: "90%", maxWidth: "400px" }}
      >
        <h2 className="mb-4">Counter App</h2>

        <div className="border rounded p-3 fs-1 bg-white">
          {state.count}
        </div>

        <div className="d-grid gap-2 mt-4">
          <button
            className="btn btn-success"
            onClick={() => dispatch({ type: "increment" })}
          >
            Increment
          </button>

          <button
            className="btn btn-primary"
            onClick={() => dispatch({ type: "decrement" })}
          >
            Decrement
          </button>

          <button
            className="btn btn-danger"
            onClick={() => dispatch({ type: "reset" })}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
export default function Reducer(state,action) {
  switch (action.type) {
    case 'increment':
        return {...state,count:state.count+1}
    case 'decrement':
        return {...state,count:state.count-1}
    case 'reset':
        return {...state,count:0}
    default:
        return state
  }
}

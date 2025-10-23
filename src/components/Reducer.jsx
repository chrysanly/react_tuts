import React, { useReducer } from "react";

function Reducer() {
  const [state, dispatch] = useReducer(reducer, { count: 0, increment: 1 });

  function reducer(state, action) {
    switch (action.type) {
      case "increment":
        return {
          count: state.count + state.increment,
          increment: state.increment,
        };
      case "decrement":
        return {
          count: state.count - state.increment,
          increment: state.increment,
        };
      case "setIncrement":
        return { count: state.count, increment: action.value };
      default:
        return state;
    }
  }
  return (
    <div>
      <h2>Count: {state.count}</h2>
      <h2>Increment: {state.increment}</h2>
      <button onClick={() => dispatch({ type: "increment" })}>Increment</button>
      <button onClick={() => dispatch({ type: "decrement" })}>Decrement</button>
      <input
        type="text"
        onChange={(e) =>
          dispatch({ type: "setIncrement", value: Number(e.target.value) })
        }
      />
      <button onClick={() => dispatch({ type: "setIncrement", value: 5 })}>
        Set Increment to 5
      </button>
    </div>
  );
}

export default Reducer;

import { useReducer, useState } from "react";

function ReducerBankSample() {
  const reducer = (state, action) => {
    if (Number(action.payload) < 0) {
      return { balance: state.balance };
    }
    switch (action.type) {
      case "deposit":
        return { balance: state.balance + Number(action.payload) };
      case "withdraw":
        return { balance: state.balance - Number(action.payload) };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, { balance: 0 });
  const [amount, setAmount] = useState(0);
  return (
    <div>
      ${state.balance}
      <input type="text" onChange={(e) => setAmount(e.target.value)} />
      <button onClick={() => dispatch({ type: "deposit", payload: amount })}>
        Deposit
      </button>
      <button onClick={() => dispatch({ type: "withdraw", payload: amount })}>
        Withdraw
      </button>
    </div>
  );
}

export default ReducerBankSample;

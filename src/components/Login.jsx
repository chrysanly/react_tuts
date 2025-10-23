import React, { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";

const Login = () => {
  const [value, setValue] = useState("");
  const { state, dispatch } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: "login", payload: value });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;

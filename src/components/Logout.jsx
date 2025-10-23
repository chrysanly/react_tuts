import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Logout = () => {
  const { user, dispatch } = useContext(UserContext);

  return (
    <div>
      <button onClick={(e) => dispatch({ type: "logout" })}>Logout</button>
    </div>
  );
};

export default Logout;

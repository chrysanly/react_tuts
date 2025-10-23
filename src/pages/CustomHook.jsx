import React from "react";
import useDisplayMessage from "../hooks/useDisplayMessage";

const CustomHook = () => {
  const [message, displayMessage] = useDisplayMessage(
    "Hello from Custom Hook!"
  );
  return (
    <div>
      <p>Message is: {message}</p>
      <button onClick={displayMessage}>Display Message</button>
    </div>
  );
};

export default CustomHook;

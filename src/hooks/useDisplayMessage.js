import { useState } from "react";

export default function useDisplayMessage(content) {
  const [message] = useState(content);
  const displayMessage = () => {
    return console.log("Message:", message);
  };
  return [message, displayMessage];
}

import React, { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const CustomHookLocalStorage = () => {
  const [value, setValue] = useState("");
  const [user, setUser] = useLocalStorage();

  const setLocalStorageData = () => {
    return setUser(value);
  };
  return (
    <div>
      <h1>CustomHookLocalStorage</h1>
      <input
        type="text"
        onChange={(e) => setValue(e.target.value)}
        value={value}
        placeholder="Set your value here"
      />
      <button onClick={setLocalStorageData}>Save Local Storage</button>
    </div>
  );
};

export default CustomHookLocalStorage;

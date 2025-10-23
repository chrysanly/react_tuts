import { useState } from "react";

export default function useLocalStorage() {
  const [userValue, setUserValue] = useState(() => getUser() || null);

  function setUser(value) {
    return localStorage.setItem("user", JSON.stringify(value));
  }
  function getUser() {
    const user = localStorage.getItem("user");
    return user;
  }
  return [userValue, setUser];
}

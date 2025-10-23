import { createContext, useReducer, useState } from "react";
const UserContext = createContext();

const UserProvider = ({ children }) => {
  //   const [user, setUser] = useState("");
  function userReducer(state, action) {
    switch (action.type) {
      case "login":
        return { ...state, user: action.payload };
      case "logout":
        return { ...state, user: "Guest" };
      default:
        return state;
    }
  }
  const [state, dispatch] = useReducer(userReducer, { user: null });

  return (
    <UserContext.Provider
      value={{
        ...state,
        dispatch,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export { UserProvider, UserContext };

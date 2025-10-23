import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Checkout = () => {
  const { user } = useContext(UserContext);
  return <div>Checkout - User: {user ? user : "Guest"}</div>;
};

export default Checkout;

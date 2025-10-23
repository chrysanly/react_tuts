import Checkout from "../components/Checkout";
import Login from "../components/Login";
import { UserProvider } from "../context/UserContext";
import Logout from "../components/Logout";

const Context = () => {
  return (
    <div>
      <UserProvider>
        <Login />
        <Checkout />
        <Logout />
      </UserProvider>
    </div>
  );
};

export default Context;

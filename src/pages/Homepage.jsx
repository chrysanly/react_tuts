import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Homepage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("Guest");
  const handleClick = () => {
    navigate("/dashboard/profile", { state: { username } });
  };
  return (
    <div>
      <h1>Homepage</h1>
      <input type="text" onChange={(e) => setUsername(e.target.value)} />
      <button onClick={handleClick}>Go to Profile</button>
    </div>
  );
}

export default Homepage;

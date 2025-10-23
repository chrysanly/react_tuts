import React from "react";
import { useLocation } from "react-router-dom";

const Profile = () => {
  const location = useLocation();
  const { username } = location.state || { username: "Guest" };
  return <div>Profile: {username}</div>;
};

export default Profile;

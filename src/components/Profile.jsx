import React from "react";
import EditForm from "./EditForm";
import { useSelector } from "react-redux";

const Profile = () => {
  const user = useSelector((state)=>state.user);
  return (
    <div>
      <EditForm user = {user} />
    </div>
  );
};

export default Profile;

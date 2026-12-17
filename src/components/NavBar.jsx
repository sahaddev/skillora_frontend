import axios from "axios";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { BASE_URL } from "../utils/constand";
import { removeUser } from "../utils/userSlice";
import { removeFeed } from "../utils/feedSlice";
import SafeImage from "./SafeImage";
import { getErrorMessage } from "../utils/apiError";
import ErrorAlert from "./ErrorAlert";

const NavBar = () => {
  const user = useSelector((store) => store.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [logoutError, setLogoutError] = useState("");
  const handleLogOut = async () => {
    setLogoutError("");
    try {
      await axios.post(BASE_URL + "/logout", {}, { withCredentials: true });
      dispatch(removeUser());
      dispatch(removeFeed());
      localStorage.removeItem("isLoggedIn");
     return navigate("/login");

    } catch (error) {
      setLogoutError(getErrorMessage(error, "Could not log out"));
    }
  };
  return (
    <>
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl">
          Skillora
        </Link>
      </div>
      {user && (
        <div className="flex gap-2">
          <div className="dropdown dropdown-end mx-5">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <SafeImage alt="user photo" src={user.profileImage} />
              </div>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <Link to="/dashboard">Dashboard</Link>
              </li>
              <li>
                <Link to="/profile" className="justify-between">
                  Profile
                  
                </Link>
              </li>
              <li>
                <Link to='/connections'>Connections</Link>
              </li>
               <li>
                <Link to = '/requests'>Request</Link>
              </li>
              <li>
                <a onClick={handleLogOut}>Logout</a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
    {logoutError && <ErrorAlert message={logoutError} />}
    </>
  );
};

export default NavBar;

import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router";
import { BASE_URL } from "../utils/constand";

const Login = () => {
  const [emailid, setEmailid] = useState("sahad@example.com");
  const [password, setPassword] = useState("Sahad@12345");
  const [error,setError]= useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  async function haddleLogin() {
    setError("");
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        { email: emailid, password: password },
        { withCredentials: true },
      );

      dispatch(addUser(res.data));
      navigate("/");
    } catch (error) {
      setError(error?.response?.data?.message || "Something went wrong");
      console.log(error?.response?.data || error.message);
    }
  }

  return (
    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mx-auto">
      <legend className="fieldset-legend">Login</legend>

      <label className="label">Email</label>
      <input
        type="email"
        className="input"
        placeholder="Email"
        value={emailid}
        onChange={(e) => setEmailid(e.target.value)}
      />

      <label className="label">Password</label>
      <input
        type="password"
        className="input"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <p style={{color: "red"}}> {error}</p>

      <button className="btn btn-neutral mt-4" onClick={haddleLogin}>
        Login
      </button>
    </fieldset>
  );
};

export default Login;

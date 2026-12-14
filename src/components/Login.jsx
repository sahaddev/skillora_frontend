import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router";
import { BASE_URL } from "../utils/constand";

const Login = () => {
  const [isLogin,setIsLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setfistName] = useState("");
  const [lastName, setlastName] = useState("");
  const [error,setError]= useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  async function handdleSignUp(params) {
    try {
      const res = await axios.post(BASE_URL+ '/signup',{
        firstName,
        lastName,
        email,
        password
      },{withCredentials:true});
      setEmail('');
      setPassword('');
      setIsLogin(true);
    } catch (error) {
      setError(error?.response?.data?.message || "Something went wrong");
    }
  }

  async function haddleLogin() {
    setError("");
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        { email: email, password: password },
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
      <legend className="fieldset-legend">{isLogin && 'Login' || 'SignUp'}</legend>
       <label className="label">FirstName</label>
      {!isLogin && (<><input
        type="text"
        className="input"
        placeholder="fistName"
        value={firstName}
        onChange={(e) => setfistName(e.target.value)}
      />
       <label className="label">LastName</label>
      <input
        type="text"
        className="input"
        placeholder="lastName"
        value={lastName}
        onChange={(e) => setlastName(e.target.value)}
      /> </> )}

      <label className="label">Email</label>
      <input
        type="email"
        className="input"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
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

      <button className="btn btn-neutral mt-4" onClick={isLogin && haddleLogin || handdleSignUp}>
        {isLogin && 'Login'||'SignUp'}
      </button>
    </fieldset>
  );
};

export default Login;

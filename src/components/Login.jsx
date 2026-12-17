import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { removeFeed } from "../utils/feedSlice";
import { Link, useNavigate } from "react-router";
import { BASE_URL } from "../utils/constand";
import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState("sahad@gmail.com");
  const [password, setPassword] = useState("sahad@123");
  const [firstName, setfistName] = useState("");
  const [lastName, setlastName] = useState("");
  const [error, setError] = useState("");
  const [IsShowPassword, setIsShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const emailRef = useRef(null);

  // Enter only submits when the cursor is inside the form
  useEffect(() => {
    emailRef.current.focus();
  }, [isLogin]);

  function swichPage() {
    setError("");
    if (isLogin) {
      setIsLogin(false);
    } else {
      setIsLogin(true);
    }
  }

  async function handdleSignUp(params) {
    setError("");
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        {
          firstName,
          lastName,
          email,
          password,
        },
        { withCredentials: true },
      );
      setEmail("");
      setPassword("");

      setIsLogin(true);
    } catch (error) {
      setError(error?.response?.data?.message || "Something went wrong");
    }
  }

  async function haddleLogin() {
    setError("");
    if(email == "" || password ==""){
    setError("Field is empty");
    return;
    }
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        { email: email, password: password },
        { withCredentials: true },
      );

      dispatch(removeFeed()); // drop any previous user's cached feed
      dispatch(addUser(res.data));
      localStorage.setItem("isLoggedIn", "true");
      navigate("/");
    } catch (error) {
      setError(error?.response?.data?.message || "Something went wrong");
      console.log(error?.response?.data || error.message);
    }
  }

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    if (isLogin) {
      haddleLogin();
    } else {
      handdleSignUp();
    }
  }

  return (
    <form onSubmit={handleSubmit}>
    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mx-auto">
      <legend className="fieldset-legend">
        {(isLogin && "Login") || "SignUp"}
      </legend>
      {!isLogin && (
        <>
          <label className="label">FirstName</label>
          <input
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
          />{" "}
        </>
      )}

      <label className="label">Email</label>
      <input
        ref={emailRef}
        type="email"
        className="input"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label className="label">Password</label>
      <div style={{ position: "relative" }}>
        <input
          type={IsShowPassword ? "text" : "password"}
          className="input"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ paddingRight: 40 }}
        />
        <button
          type="button"
          aria-label={IsShowPassword ? "Hide password" : "Show password"}
          onClick={() => setIsShowPassword((prev) => !prev)}
          style={{
            position: "absolute",
            right: 10,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 1, // keeps the icon above the DaisyUI input
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            display: "flex",
          }}
        >
          {IsShowPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      <p style={{ color: "red" }}> {error}</p>

      <button  type="submit" className="btn btn-neutral mt-4">
        {(isLogin && "Login") || "SignUp"}
      </button>
      <p
        onClick={() => {
          swichPage();
        }}
        style={{ color: "white" }}
      >
        {" "}
        {(!isLogin && "Login") || "SignUp"}
      </p>
    </fieldset>
    </form>
  );
};

export default Login;

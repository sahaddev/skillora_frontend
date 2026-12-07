import React, { useState } from 'react'
import axios from 'axios';

const Login = () => {
  
  const [emailid,setEmailid]= useState('test@example.com');
  const [password,setPassword]= useState('test@12345');

  async function haddleLogin(){
    try {
    const res = await axios.post('http://localhost:7777/login',{email:emailid,password:password},{withCredentials: true});
      console.log(res);
    } catch (error) {
      console.log(error.message);
    }
  }
  
  return (
    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mx-auto">
  <legend className="fieldset-legend">Login</legend>

  <label className="label">Email</label>
  <input type="email" className="input" placeholder="Email" value={emailid} onChange={(e)=>setEmailid(e.target.value)}/>

  <label className="label">Password</label>
  <input type="password" className="input" placeholder="Password" value={password} onChange={(e)=> setPassword(e.target.value)}/>

  <button className="btn btn-neutral mt-4" onClick={haddleLogin}>Login</button>
</fieldset>
  )
}

export default Login
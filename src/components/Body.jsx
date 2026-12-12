import React from 'react'
import NavBar from './NavBar'
import Footer from './Footer'
import { Outlet , useNavigate} from 'react-router'
import axios from 'axios'
import { BASE_URL } from '../utils/constand'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../utils/userSlice'
import { useEffect as onEffect } from 'react'

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state)=> state.user);
 async function getUser (){
  if(user) return;
  try {
    const res = await axios.get(BASE_URL + "/profile/view", { withCredentials: true });
     dispatch(addUser(res.data));
  } catch (error) {
    if(error.response.status === 401){
      navigate('/login');
    }
    console.log(error)
  }
 }

 onEffect(() => {
  getUser();
 }, [])
  return (
    <div>
      <NavBar></NavBar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>

  )
}

export default Body
import NavBar from './NavBar'
import Footer from './Footer'
import { Outlet, useLocation, useNavigate } from 'react-router'
import axios from 'axios'
import { BASE_URL } from '../utils/constand'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../utils/userSlice'
import { useEffect as onEffect } from 'react'

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state)=> state.user);
  const { pathname } = useLocation();
  const isLoginPage = pathname === '/login';

  async function getUser() {
    try {
      // the browser sends the cookie, the server decides if it is valid
      const res = await axios.get(BASE_URL + "/profile/view", { withCredentials: true });
      dispatch(addUser(res.data.data));
    } catch (error) {
      console.log(error.message);
      navigate('/login', { replace: true });
    }
  }

  onEffect(() => {
    if (!user && !isLoginPage) getUser();
  }, [user, pathname]);

  return (
    <div>
      <NavBar></NavBar>
      {/* don't show a protected page until we know who the user is */}
      {(user || isLoginPage) && <Outlet />}
      {/* <Footer></Footer> */}
    </div>

  )
}

export default Body
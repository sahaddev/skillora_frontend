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
      localStorage.removeItem('isLoggedIn'); // cookie is invalid/expired
      navigate('/login', { replace: true });
    }
  }

  onEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn');
    if (!loggedIn) {
      // never logged in: only /login is reachable
      if (!isLoginPage) navigate('/login', { replace: true });
      return;
    }
    // logged in: keep them off /login
    if (isLoginPage) {
      navigate('/', { replace: true });
      return;
    }
    if (!user) getUser(); // page refresh: restore user from the cookie
  }, [user, pathname]);

  return (
    <div>
      <NavBar></NavBar>
      {/* don't show a protected page until we know who the user is */}
      {(user || (isLoginPage && !localStorage.getItem('isLoggedIn'))) && <Outlet />}
      {/* <Footer></Footer> */}
    </div>

  )
}

export default Body
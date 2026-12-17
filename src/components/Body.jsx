import NavBar from './NavBar'
import Footer from './Footer'
import { Outlet, useLocation, useNavigate } from 'react-router'
import axios from 'axios'
import { BASE_URL } from '../utils/constand'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../utils/userSlice'
import { useEffect as onEffect, useState } from 'react'
import ErrorAlert from './ErrorAlert'
import { getErrorMessage, isAuthError } from '../utils/apiError'

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state)=> state.user);
  const { pathname } = useLocation();
  const isLoginPage = pathname === '/login';
  const [loadError, setLoadError] = useState('');

  async function getUser() {
    setLoadError('');
    try {
      // the browser sends the cookie, the server decides if it is valid
      const res = await axios.get(BASE_URL + "/profile/view", { withCredentials: true });
      dispatch(addUser(res.data.data));
    } catch (error) {
      if (isAuthError(error)) {
        localStorage.removeItem('isLoggedIn'); // cookie is invalid/expired
        navigate('/login', { replace: true });
      } else {
        // server down / network problem: don't log the user out
        setLoadError(getErrorMessage(error));
      }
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
      {loadError && !user && <ErrorAlert message={loadError} onRetry={getUser} />}
      {(user || (isLoginPage && !localStorage.getItem('isLoggedIn'))) && <Outlet />}
      {/* <Footer></Footer> */}
    </div>

  )
}

export default Body
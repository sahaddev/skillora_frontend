import { BrowserRouter,Routes,Route } from "react-router";
import Body from "./Body";
import Login from "./Login";
import Dashbord from "./Dashbord";

function App() {
  return (
    <>
      <BrowserRouter basename="/">
      <Routes>
        <Route path="/" element={<Body />} >
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashbord />} />
        </Route>
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App

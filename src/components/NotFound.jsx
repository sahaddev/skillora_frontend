import { Link } from "react-router";

const NotFound = () => (
  <div className="text-center mt-20">
    <h1 className="text-6xl font-bold">404</h1>
    <p className="mt-4 text-lg">This page doesn't exist.</p>
    <Link to="/" className="btn btn-primary mt-6">
      Back to home
    </Link>
  </div>
);

export default NotFound;

import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const PrivateRoute = ({ children }) => {
  const user = useSelector((state) => state.auth.user); // Get the user from the Redux store

  if (!user) {
    // If there's no user (i.e., not logged in), redirect to the login page
    return <Navigate to="/login" />;
  }

  // If the user is logged in, render the protected route
  return children;
};

export default PrivateRoute;

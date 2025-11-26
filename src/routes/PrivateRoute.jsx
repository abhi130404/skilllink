import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const token=true;

  if (!token) {
    return <Navigate to="/" replace />; 
  }

  return <Outlet />; 
};

export default PrivateRoute;

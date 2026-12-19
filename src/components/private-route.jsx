import { Navigate, Outlet } from "react-router";
import useAuthContext from "../hooks/use-auth-context";

export default function PrivateRoute() {
  const { isAuthenticated } = useAuthContext();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

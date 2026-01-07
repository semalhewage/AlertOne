import { Navigate, useParams } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;
  const { id } = useParams();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    const correctPath = `/app/${user.id}/${user.role.toLowerCase()}/dashboard`;
    return <Navigate to={correctPath} replace />;
  }

  if (id && id !== user.id) {
    const correctPath = `/app/${user.id}/${user.role.toLowerCase()}/dashboard`;
    return <Navigate to={correctPath} replace />;
  }

  return children;
}

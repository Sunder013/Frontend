import { Navigate } from 'react-router-dom';

function ProtectedRoutes({ children }) {
  const user = localStorage.getItem('userinfo');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoutes;
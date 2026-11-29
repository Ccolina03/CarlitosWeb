import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";

const AuthenticatedRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects" element={<Navigate to="/#projects" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AuthenticatedRoutes;

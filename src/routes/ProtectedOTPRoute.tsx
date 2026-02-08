import { Navigate } from "react-router-dom";

export default function ProtectedOTPRoute({
  children,
}: {
  children: JSX.Element;
}) {
  const pending = sessionStorage.getItem("pending_verification");

  if (!pending) {
    return <Navigate to="/register" replace />;
  }

  return children;
}

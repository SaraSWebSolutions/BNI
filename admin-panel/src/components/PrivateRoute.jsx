// // components/PrivateRoute.jsx
// import { Navigate } from "react-router-dom";

// export default function PrivateRoute({ children, roles }) {
//   const user = JSON.parse(localStorage.getItem("user"));

//   if (!user) return <Navigate to="/" />;

//   if (roles && !roles.includes(user.role)) {
//     return <Navigate to="/unauthorized" />;
//   }

//   return children;
// }
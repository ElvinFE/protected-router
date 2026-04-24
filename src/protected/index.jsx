import React, { useContext } from "react";
import LoginContext from "../context";
import { Navigate } from "react-router";

function ProtectedRoute({ children }) {

  const {isLogged} = useContext(LoginContext);

if(!isLogged) return <Navigate to= "/login"/>
return children


  
}

export default ProtectedRoute;

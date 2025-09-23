import React from "react";
import { Navigate } from "react-router-dom";

// const navigate = useNavigate();

//privateRoute -> sirf login hone ke baad access milega
export function PrivateRoute({children}) {
    const isLoggedIn = localStorage.getItem('isAuthenticated') === 'true';

    if(isLoggedIn) {
       return children
    
    } else {
        return <Navigate to="/login" />
    }
}



export function PublicRoute({children}) {
    const isLoggedIn = localStorage.getItem('isAuthenticated') === 'true'

    if(!isLoggedIn) {
       return children
    
    } else {
        return <Navigate to = "/home" />
    }
}
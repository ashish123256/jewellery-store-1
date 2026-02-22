// auth hook
import {useState, useEffect} from "react";
import cookies from "js-cookie";
import axios from "../api/api";

const useAuth = () => {
    const token = cookies.get("token");
    const [isAuthenticated, setIsAuthenticated] = useState(!!token);

    useEffect(() => {
        // Effect cleanup or additional logic if needed
    },[]);


    const register= async (name, email, password) => {
        try {
            const response = await axios.post(`/auth/register`, {name, email, password});   
            if(response.status === 201){
                console.log("Registration successful");
            }
        } catch (error) {
            console.error("Registration failed", error);
        }
    };

    const login = async (email, password) => {
        try {
            const response = await axios.post(`/auth/login`, {email, password}, {withCredentials:true});
            if(response.status === 200){
                setIsAuthenticated(true);
            }
        } catch (error) {
            console.error("Login failed", error);
        }
    };

    const logout = async () => {
        try {
            const response = await axios.post(`/auth/logout`, {}, {withCredentials:true});
            if(response.status === 200){
                setIsAuthenticated(false);
            }

        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    return {isAuthenticated, login, logout, register};
}

export default useAuth;









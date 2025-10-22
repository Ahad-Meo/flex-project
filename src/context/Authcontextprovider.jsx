import React, { useState } from "react";
import Authcontext from "./Authcontext";
import axios from "axios";

const Authcontextprovider = ({ children }) => {
  // const [isregister, setIsregister] = useState(false);
const [user,setUser]= useState(null)
const [ token,setToken] = useState(null)
  const login = async (credentials) => {
    try {
      const response = await axios.post("http://localhost:9000/user/login",credentials);
      const data = response.data;
       localStorage.setItem("token",data.token)
        localStorage.setItem("user",data.user)

     setUser(data.user)
     setToken(data.token)



      return { status: "OK", };
    } catch (error) {
      console.error("Login Failed:", error);
      return { status: "FAIL", message: error.message };
    }
  };

  const signup = async (credentials) => {
  try {
    const response = await axios.post("http://localhost:9000/user/signup", credentials);
    const data = response.data;
    console.log("Signup Success:", data);
    return { status: "OK", data };
  } catch (error) {
    console.error("Signup Failed:", error.response?.data || error.message);
    return {
      status: "FAIL",
      message: error.response?.data?.errors || error.message,
    };
  }
};


  const logout = ()=>{
    setToken(null)
    setUser(null)
    localStorage.removeItem("token")
     localStorage.removeItem("user")
     return{status:"OK"}
  }

  return (
    <Authcontext.Provider value={{user,token, login,logout,signup }}>
      {children}
    </Authcontext.Provider>
  );
};

export default Authcontextprovider;

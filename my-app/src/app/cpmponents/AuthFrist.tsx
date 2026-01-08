// "use client";

// import { useState } from "react";
// import Login from "./Login";
// import Sighnup from "./Sighnup";

// const AuthModal = ({ onClose }: { onClose: () => void }) => {
//   const [mode, setMode] = useState<"login" | "register">("login");

//   return (
//     <>
//       {mode === "login" ? (
//         <Login
//           onSwitch={() => setMode("register")}
//           onClose={onClose}
//         />
//       ) : (
//         <Sighnup onSwitch={() => setMode("login")} />
//       )}
//     </>
//   );
// };

// export default AuthModal;

"use client";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { ProductsResponce } from "@/UI/BestSeller";
import axios from "@/api/axios";
import { useIsLogin } from "../store/useIsLogin";

const AuthFrist = () => {
  const{setIsLogin}=useIsLogin()
  const { data ,isSuccess } = useQuery<ProductsResponce>({
    queryKey: ["first"],
    queryFn: async () => {
      const { data } = await axios.get("/api/user/is-auth");
      return data;
    }
  });
  useEffect(()=>{
 if(data?.success===true){
  setIsLogin(true)
  
 }
  },[isSuccess])
  return <div></div>;
};

export default AuthFrist;

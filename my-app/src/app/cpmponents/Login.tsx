// "use client";

// import { useMutation } from "@tanstack/react-query";
// import axios from "@/api/axios";
// import { useAuthStore } from "@/app/store/useIsLogin";
// import { useState } from "react";

// const Login = ({
//   onSwitch,
//   onClose,
// }: {
//   onSwitch: () => void;
//   onClose: () => void;
// }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const login = useAuthStore((s) => s.login);

//   const { mutate, isPending } = useMutation({
//     mutationFn: () =>
//       axios.post("/user/login", {
//         email,
//         password,
//       }),
//     onSuccess: (res) => {
//       login(res.data.token); //
//       onClose();
//     },
//   });

//   return (
//     <form
//       onSubmit={(e) => {
//         e.preventDefault();
//         mutate();
//       }}
//       className="fixed inset-0 z-30 flex items-center bg-black/50"
//     >
//       <div className="flex flex-col gap-4 m-auto p-8 bg-white rounded">
//         <p className="text-2xl m-auto">
//           <span className="text-primary">User</span> Login
//         </p>

//         <input onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
//         <input
//           onChange={(e) => setPassword(e.target.value)}
//           placeholder="Password"
//           type="password"
//         />

//         <p>
//           Create an account?
//           <span onClick={onSwitch} className="text-primary cursor-pointer">
//             click here
//           </span>
//         </p>

//         <button disabled={isPending}>
//           {isPending ? "Loading..." : "Login"}
//         </button>
//       </div>
//     </form>
//   );
// };

// export default Login;

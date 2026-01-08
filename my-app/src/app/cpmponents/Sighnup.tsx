// "use client";

// import { useMutation } from "@tanstack/react-query";
// import axios from "@/api/axios";
// import { useState } from "react";

// const Sighnup = ({ onSwitch }: { onSwitch: () => void }) => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const { mutate, isPending } = useMutation({
//     mutationFn: () =>
//       axios.post("/user/register", {
//         name,
//         email,
//         password,
//       }),
//     onSuccess: () => {
//       alert('registery was succsessfull');
//       onSwitch();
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
//           <span className="text-primary">User</span> Sign Up
//         </p>

//         <input onChange={(e) => setName(e.target.value)} placeholder="Name" />
//         <input onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
//         <input
//           onChange={(e) => setPassword(e.target.value)}
//           placeholder="Password"
//           type="password"
//         />

//         <p>
//           Already have account?
//           <span onClick={onSwitch} className="text-primary cursor-pointer">
//             click here
//           </span>
//         </p>

//         <button disabled={isPending}>
//           {isPending ? "Loading..." : "Create Account"}
//         </button>
//       </div>
//     </form>
//   );
// };

// export default Sighnup;
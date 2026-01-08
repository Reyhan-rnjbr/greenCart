"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useIsLogin } from "../store/useIsLogin";
import { useModule } from "../store/useModule";
import IFIsLogin from "./IFIsLogin";
import { useRouter } from "next/navigation"



const Header = () => {
  const {  setIsOpen } = useModule();
  const{IsLogin}=useIsLogin();
  const router = useRouter();

  return (
    <div className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300">
      <div>
        <img src="/logo.svg" alt="" className="cursor-pointer w-34 md:w-38" />
      </div>
      <div className="hidden md:flex items-center gap-8">
        <button className="border border-gray-300 px-3 py-1 rounded-full text-xs cursor-pointer opacity-80">
          Seller Dashboard
        </button>
        <Link href="/" className="">
          Home
        </Link>
        <div className="flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full max-lg:hidden">
          <input
            type="text"
            placeholder="Search products"
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
          />
          <img src="/search.svg" alt="" className="w-4 h-4" />
        </div>
        <div className="relative cursor-pointer">
          <img src="sabad.svg" alt="" className="w-6 opacity-80" />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-[#4fbf8b] w-4.5 h-4.5 rounded-full">
            0
          </button>
        </div>
      
       
          
           {IsLogin ? (
          <IFIsLogin />
        ) : (
          <button
            onClick={() => {
              setIsOpen(true);
            }}
            className="cursor-pointer px-8 py-2 bg-primary transition bg-[#4fbf8b] text-white rounded-full"
          >
            Login
          </button>
        )}
      </div>

      {/* ================= AUTH MODAL ================= */}
      
    </div>
  );
};

export default Header;

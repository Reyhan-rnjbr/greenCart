"use client";
import Link from "next/link";
import React from "react";

const Categories = () => {
  return (
    <div className="mt-16">
      <p className="text-2xl md:text-3xl font-medium">Categories</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 mt-6 gap-6">
        <Link href="/allProducts/Veggies">
          <div className="group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center bg-[#fef6da]">
            <img
              src="/gori1.png"
              alt=""
              className="group-hover:scale-108 transition max-w-28"
            />
            <p className="text-sm font-medium">Organic veggies</p>
          </div>
        </Link>
        <Link href="/allProducts/Fruit">
          <div className="group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center bg-[#fee0e0]">
            <img
              src="/gori2.png"
              alt=""
              className="group-hover:scale-108 transition max-w-28"
            />
            <p className="text-sm font-medium">Fresh Fruits</p>
          </div>
        </Link>
        <Link href="/allProducts/Drinks">
          <div className="group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center bg-[#f0f5de]">
            <img
              src="/gori3.png"
              alt=""
              className="group-hover:scale-108 transition max-w-28"
            />
            <p className="text-sm font-medium">Cold Drinks</p>
          </div>
        </Link>
        <Link href="/allProducts/Instant">
          <div className="group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center bg-[#e1f5ec]">
            <img
              src="/gori4.png"
              alt=""
              className="group-hover:scale-108 transition max-w-28"
            />
            <p className="text-sm font-medium">Instant Food</p>
          </div>
        </Link>
        <Link href="/allProducts/Dairy">
          <div className="group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center bg-[#fee6cd]">
            <img
              src="/gori5.png"
              alt=""
              className="group-hover:scale-108 transition max-w-28"
            />
            <p className="text-sm font-medium">Dairy Products</p>
          </div>
        </Link>
        <Link href="/allProducts/Bakery">
          <div className="group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center bg-[#e0f6fe]">
            <img
              src="/gori6.png"
              alt=""
              className="group-hover:scale-108 transition max-w-28"
            />
            <p className="text-sm font-medium">Bakery & Breads</p>
          </div>
        </Link>
        <Link href="/allProducts/Grains">
          <div className="group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center bg-[#f1e3f9]">
            <img
              src="/gori7.png"
              alt=""
              className="group-hover:scale-108 transition max-w-28"
            />
            <p className="">Grains & Cereals</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Categories;

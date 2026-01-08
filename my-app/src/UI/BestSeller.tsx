"use client";
import { useQuery } from "@tanstack/react-query";
import axios from "@/api/axios";
import { dirname } from "path";
import React from "react";
 export type Products = {
  category: string;
  createdAt: string;
  description: string[];
  image: string[];
  inStock: boolean;
  name: string;
  offerPrice: number;
  price: number;
  updatedAt: string;
  __v: number;
  _id: string;
};

 export type ProductsResponce = {
  success: boolean;
  products: Products[];
};
const BestSeller = () => {
  const { data } = useQuery<ProductsResponce>({
    queryKey: ["products"],
    queryFn: async () => {
      const { data } = await axios.get("/api/product/list");
      return data;
    },
  });
  return (
    <div className="mt-16">
      <p className="text-2xl md:text-3xl font-medium">Best Sellers</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6">
        {data?.products.slice(0, 5).map((item) => (
          <div
            key={item._id}
            className="border border-gray-500/20 rounded-md max-w-54 md:px-4 px-3 py-2"
          >
            <div className="group cursor-pointer flex items-center justify-center py-2">
              <img
                src={item.image[0]}
                alt=""
                className="group-hover:scale-105 transition max-w-26 md:max-w-36"
              />
            </div>
            <div className="text-gray-500/60 text-sm">
              <p className='className="text-gray-500/60 text-sm"'>
                {item.category}
              </p>
              <p className="text-gray-700 font-medium text-lg truncate w-full">
                {item.name}
              </p>
              <div className="flex items-center gap-0.5">
                <img src="/star.svg" alt="" className="md:w-3.5 w3" />
                <img src="/star.svg" alt="" className="md:w-3.5 w3" />
                <img src="/star.svg" alt="" className="md:w-3.5 w3" />
                <img src="/star.svg" alt="" className="md:w-3.5 w3" />
                <img src="/star2.svg" alt="" className="md:w-3.5 w3" />
                <p></p>
              </div>
              <div className="flex items-end justify-between mt-2">
                <p className="md:text-xl text-base font-medium text-primary">
                  {item.price}
                  <span className="text-gray-500/60 md:text-sm text-xs line-through">
                    {item.offerPrice}
                  </span>
                </p>
                <div className="flex items-center cursor-pointer justify-center gap-1 bg-[#e1fee2] border border-[#4fbf8b] px-2 md:w-20 w-16 h-8.5 rounded">
                  <img src="/sabad2.svg" alt="" className="w-3.5" />
                  <button>Add</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestSeller;

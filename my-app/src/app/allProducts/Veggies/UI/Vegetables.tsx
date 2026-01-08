"use client"
import React from 'react'
import axios from "@/api/axios";
import { ProductsResponce } from '@/UI/BestSeller';
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

const Vegetables=()=> {
     const { data } = useQuery<ProductsResponce>({
    queryKey: ["Vegetables"],
    queryFn: async () => {
      const { data } = await axios.get("/api/product/list");
      return data;
    },
  });
  return (
   <div className="px-6 md:px-16 lg:px-24 xl:px-32">
      <div className="mt-16">
        {/* title */}
        <div className="flex flex-col items-end w-max">
          <p className="text-2xl font-medium">ORGANIC VEGGIES</p>
          <div className="w-16 h-0.5 bg-primary rounded-full" />
        </div>

        {/* products grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6 mt-6">
          {data?.products
            .filter((product) => product.category === "Vegetables")
            .map((item) => (
              <Link
                key={item._id}
                href={`/allProducts/${item.category}/${item._id}`}
              >
                <div className="border border-gray-500/20 rounded-md md:px-4 px-3 py-2 hover:shadow-sm transition">
                  {/* image */}
                  <div className="group cursor-pointer flex items-center justify-center py-2">
                    <img
                      src={item.image[0]}
                      alt={item.name}
                      className="group-hover:scale-105 transition max-w-26 md:max-w-36"
                    />
                  </div>

                  {/* info */}
                  <div className="text-gray-500/60 text-sm">
                    <p>{item.category}</p>
                    <p className="text-gray-700 font-medium text-lg truncate w-full">
                      {item.name}
                    </p>
                  </div>

                  {/* rating */}
                  <div className="flex items-center gap-0.5">
                    <img src="/star.svg" className="md:w-3.5 w-3" />
                    <img src="/star.svg" className="md:w-3.5 w-3" />
                    <img src="/star.svg" className="md:w-3.5 w-3" />
                    <img src="/star.svg" className="md:w-3.5 w-3" />
                    <img src="/star2.svg" className="md:w-3.5 w-3" />
                    <p className="text-xs">(4)</p>
                  </div>

                  {/* price & button */}
                  <div className="flex items-end justify-between mt-2">
                    <p className="md:text-xl text-base font-medium text-primary">
                      ${item.price}
                      <span className="text-gray-500/60 md:text-sm text-xs line-through ml-1">
                        ${item.offerPrice}
                      </span>
                    </p>

                    <button className="flex items-center justify-center gap-1 bg-primary/10 border border-primary/40 px-2 md:w-20 w-16 h-8.5 rounded text-primary">
                      <img src="/sabad2.svg" className="w-3.5" />
                      Add
                    </button>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
  
}

export default Vegetables
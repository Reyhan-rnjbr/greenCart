"use client"
import { useQuery } from '@tanstack/react-query'
import axios from '@/api/axios'
import {ProductsResponce} from "@/UI/BestSeller"
import React from 'react'

const Products=()=> {
    const {data}=useQuery<ProductsResponce>({
        queryKey:["allProducts"],
        queryFn:async()=>{
         const {data}=await axios.get("/api/product/list")
         return data
        }
    })
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32'>
        <div className='mt-16 flex flex-col'>
            <div className='flex flex-col items-end w-max'>
                <p className='text-2xl font-medium uppercase'>products</p>
                <div className='w-16 h-0.5 bg-primary rounded-full'></div>
            </div>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6'>
                {data?.products.map((item)=>
                <div className='border border-gray-500/20 rounded-md max-w-54 md:px-4 px-3 py-2' key={item._id}>
                    <div className='group cursor-pointer flex items-center justify-center py-2'>
                        <img src={item.image[0]} alt="" className='group-hover:scale-105 transition max-w-26 md:max-w-36'/>
                    </div>
                    <div className='text-gray-500/60 text-sm'>
                        <p>{item.category}</p>
                        <p className='text-grey700 font-medium text-lg'>{item.name}</p>
                    </div>
                    <div className='flex items-center gap-0.5'>
                        <img src="star.svg" alt="" className='md:w-3.5 w3'/>
                        <img src="star.svg" alt="" className='md:w-3.5 w3'/>
                        <img src="star.svg" alt="" className='md:w-3.5 w3'/>
                        <img src="star.svg" alt="" className='md:w-3.5 w3'/>
                        <img src="star2.svg" alt="" className='md:w-3.5 w3'/>
                        <p>(4)</p>
                    </div>
                    <div className='flex items-end justify-between mt-2'>
                        <p className='md:text-xl text-base font-medium text-[#4fbf8b]'>
                            ${item.price}
                            <span className='text-gray-500/60 md:text-sm text-xs line-through'>${item.offerPrice}</span>
                        </p>
                    </div>
                    <div className='text-[#4fbf8b]'>
                        <button className='flex items-center cursor-pointer justify-center gap-1 bg-[#e1fee2] border border-[#4fbf8b] px-2 md:w-20 w-16 h-8.5 rounded'>
                            <img src="/sabad2.svg" alt="" className='w-3.5'/>
                            Add
                        </button>
                    </div>
                </div>
            )
            }
                
            </div>
        </div>
    </div>
  )
}

export default Products
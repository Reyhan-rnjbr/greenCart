"use client"
import React from 'react'

const Delivery=()=> {
  return (
    <div className='relative mt-24'>
        <img src="/delivery.png" alt="" className='w-full hidden md:block'/>
        <div className='absolute inset-0 flex flex-col items-center md:items-end md:justify-center pt-16 md:pt-0 md:pr-24'>
            <h1 className='text-2xl md:text-3xl font-semibold text-[#4fbf8b] mb-6'>Why We Are the Best?</h1>
            <div className='flex items-center gap-4 mt-2'>
                <img src="/car.svg" alt="" className='md:w-11 w-9'/>
                <div>
                    <h3 className='text-lg md:text-xl font-semibold'></h3>
                    <p className='text-gray-500/70 text-xs md:text-sm'>Groceries delivered in under 30 minutes.</p>
                </div>
            </div>
            <div className='flex items-center gap-4 mt-2'>
                <img src="/leaf.svg" alt="" className='md:w-11 w-9'/>
                <div>
                    <h3 className='text-lg md:text-xl font-semibold'>Freshness Guaranteed</h3>
                    <p className='text-gray-500/70 text-xs md:text-sm'>Fresh produce straight from the source.</p>
                </div>
            </div>
            <div className='flex items-center gap-4 mt-2'>
                <img src="/coin.svg" alt="" className='md:w-11 w-9'/>
                <div>
                    <h3 className='text-lg md:text-xl font-semibold'>Affordable Prices</h3>
                    <p className='text-gray-500/70 text-xs md:text-sm'>Quality groceries at unbeatable prices.</p>
                </div>
            </div>
            <div className='flex items-center gap-4 mt-2'>
                <img src="/trust.svg" alt="" className='md:w-11 w-9'/>
                <div>
                    <h3 className='text-lg md:text-xl font-semibold'>Trusted by Thousands</h3>
                    <p className='text-gray-500/70 text-xs md:text-sm'>Loved by 10,000+ happy customers.</p>
                </div>
                
            </div>
        </div>
    </div>
  )
}

export default Delivery
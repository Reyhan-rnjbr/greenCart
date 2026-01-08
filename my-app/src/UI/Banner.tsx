"use client"
import Link from 'next/link'
import React from 'react'

const Banner=()=> {
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32'>
        <div className='mt-10'>
            <div className='relative'>
                <img src="/banner.png" alt="" className='w-full hidden md:block'/>
                <div className='absolute inset-0 flex flex-col items-center md:items-start justify-end md:justify-center pb-24 md:pb-0 px-4 md:pl-18 lg:pl-24'>
                    <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold text-center md:text-left max-w-72 md:max-w-80 lg:max-w-105 leading-tight lg:leading-15'>Freshness You Can Trust, Savings You will Love!</h1>
                    <div className='flex items-center mt-6 font-medium'>
                        <Link href="/products">
                            <button className='group flex items-center gap-2 px-7 md:px-9 py-3 bg-[#4fbf8b] hover:bg-primary-dull transition rounded text-white cursor-pointer' >Shop now</button>
                        </Link>
                        <Link href="/deals" className='group hidden md:flex items-center gap-2 px-9 py-3 cursor-pointer'>
                            <img src="/arrow.svg" alt="" className='transition group-hover:translate-x-1'/>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Banner
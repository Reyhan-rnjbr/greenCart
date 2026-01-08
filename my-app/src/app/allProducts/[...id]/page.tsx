
import { ProductsResponce } from '@/UI/BestSeller';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import Details from './Details';

const page = async(props:PageProps<"/allProducts/[...id]">) => {
    const{id}=await props.params
   
    
  
  return (
  <Details postId={id}/>
  )
}

export default page
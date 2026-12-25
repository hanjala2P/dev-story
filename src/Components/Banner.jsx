'use client';

import { useRouter } from 'next/navigation';
import React from 'react';


const Banner = () => {
      const router = useRouter();
    const handleBtn=()=>{
      
        const password = prompt("Enter your password");
        if(password === "1234"){
            console.log(router);
            router.push('/dashboard')
        }
    }
    return (
        <div className='px-2 py-4 bg-linear-60 to-amber-900 from-amber-50'>
           <div className='space-y-2 m-12 text-center'>
             <h1 className='font-bold text-6xl'>NEVER GIVE UP </h1>
            <h2 className='font-semibold text-2xl'>Stay calm and practice</h2>
            <button onClick={handleBtn}  className='px-4 py-2 bg-amber-500 rounded-lg hover:bg-amber-900 duration-300 mt-6'>Share stories</button>
           </div>
            
        </div>
    );
};

export default Banner;
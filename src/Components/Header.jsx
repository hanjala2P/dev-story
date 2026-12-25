'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import NavLink from './NavLink';

const Header = () => {
    const pathName = usePathname();
    console.log(pathName);
    if(pathName.startsWith('/dashboard')) return <></>
    return (
        <div>
             <header className="px-16 py-4 flex justify-between items-center">
         <Link href={'/'} className="font-bold text-2xl text-amber-500"> Dev story🧑‍💻</Link>
         <nav className='space-x-12 '>
            
            <NavLink href={'/stories'} className='hover:text-amber-500'> Stories</NavLink>
            <NavLink href={'/tuitorials'} className='hover:text-amber-500'> Tuitorials</NavLink>
            <NavLink href={'/register'} className='hover:text-amber-500'>Register</NavLink>
            <NavLink href={'/about'} className='hover:text-amber-500'> About</NavLink>
         </nav>
         <Link href={'/login'} className='py-2 px-9 rounded-lg bg-amber-500 hover:bg-amber-900 duration-300'>Login</Link>
        </header>
        </div>
    );
};

export default Header;
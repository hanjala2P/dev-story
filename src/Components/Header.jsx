import Link from 'next/link';
import React from 'react';

const Header = () => {
    return (
        <div>
             <header className="px-16 py-4 flex justify-between items-center">
         <Link href={'/'} className="font-bold text-2xl text-amber-500"> Dev story🧑‍💻</Link>
         <nav className='space-x-12 '>
            <Link href={'/'} className='hover:text-amber-500'> Home</Link>
            <Link href={'/stories'} className='hover:text-amber-500'> Stories</Link>
            <Link href={'/tuitorials'} className='hover:text-amber-500'> Tuitorials</Link>
            <Link href={'/about'} className='hover:text-amber-500'> About</Link>
         </nav>
         <Link href={'/login'} className='py-2 px-9 rounded-lg bg-amber-500 hover:bg-amber-900 duration-300'>Login</Link>
        </header>
        </div>
    );
};

export default Header;
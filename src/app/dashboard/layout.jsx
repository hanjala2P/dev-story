import Link from 'next/link';
import React from 'react';

const DashboardLayout = ({children}) => {
    return (
        <div className='grid grid-cols-12 gap-5 min-h-screen'>
            <div className="col-span-2 border-r-2">
                <h2 className='text-2xl font-bold text-amber-700 '>Naviagtion 😩</h2>
                <div className="flex flex-col mt-12 space-y-4">
                    <Link href={'/dashboard/add-story'} className='hover:underline hover:text-amber-600 hover:bg-amber-200 duration-300 py-3 px-6'>Add story</Link>
                    <Link href={'/dashboard/my-profile'} className='hover:underline hover:text-amber-600 hover:bg-amber-200 duration-300 py-3 px-6'>My profile</Link>
                    <Link href={'/dashboard/settings'} className='hover:underline hover:text-amber-600 hover:bg-amber-200 duration-300 py-3 px-6'>Settings</Link>

            
                </div>
            </div>
            <div className="col-span-10">{children}</div>
         
        </div>
    );
};

export default DashboardLayout;
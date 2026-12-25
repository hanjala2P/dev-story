import React from 'react';

const AuthLayout = ({children}) => {
    return (
        <div className='flex min-h-screen gap-5'>
            <div className="flex-3">{children}</div>
            <div className="flex-1 bg-amber-500 p-5 text-7xl font-bold"> welcome  here in the auth</div>
        </div>
    );
};

export default AuthLayout;
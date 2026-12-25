import React from 'react';

const Title = ({children}) => {
    return (
        <div className='bg-linear-60 from-amber-50 to bg-amber-900 p-4 text-black '>
            <h2>{children}</h2>
        </div>
    );
};

export default Title;
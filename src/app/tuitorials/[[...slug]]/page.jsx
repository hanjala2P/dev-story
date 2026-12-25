import Title from '@/Components/Title';
import React from 'react';

const Tuitorials = async ({params}) => {
    const {slug}= await params;
    const [technology , topic , page_no, subject]=slug
    return (
        <div>
            <Title>{technology} Tuitorials</Title>
            <h2>{topic}</h2> <hr />
            <div className="flex justify-between"></div>
             <h3>{subject}</h3>
             <p>page no:{page_no}</p>
        </div>
        // http://localhost:3000/tuitorials/react/useEffect()/pages/22/cleanup%20function
    );
};

export default Tuitorials;
import React, { useEffect, useState } from 'react';
import { FaFire } from 'react-icons/fa';
import Provider from './Provider';

const TopProviders = () => {
    const [provider, setProvider] = useState([]);
    useEffect(() => {
        fetch('/skill.json')
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                setProvider(data)
            })
            .catch(err => console.log('skill err', err))
    }, [])
    // console.log(provider);
    const top = provider?.filter(pro => pro.rating >= 4.8);
    // console.log(top);
    return (
        <div className='my-6'>
            <div className='flex justify-center items-center gap-2  mb-4'>
                <h2 className='text-center  font-bold text-xl'>Top Rated Providers </h2>
                <span className='text-red-500'><FaFire size={20} /></span>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 justify-center items-center gap-2'>
                {
                    top.map(t => <Provider key={t.skillId} t={t} />)
                }
            </div>
        </div>
    );
};

export default TopProviders;
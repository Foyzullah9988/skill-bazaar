import React from 'react';
import { FaStar } from 'react-icons/fa';

const Provider = ({ t }) => {
    
        return (
            <div className='bg-base-300 p-3 rounded-2xl flex justify-evenly items-center space-y-5 ' data-aos="fade-up">
                <div className='mt-6'>
                    <img src={t.providerImage} className='w-24 h-24 object-cover rounded-full' alt="" />
                </div>
                <div className=''>
                    <h2 className='text-xl font-semibold'>{t.providerName}</h2>
                    <div className='text-amber-500 flex justify-start items-center gap-1'>
                        <span><FaStar /></span>
                        <p className=' font-medium '>{t.rating}</p>
                    </div>
                    <div className='flex justify-center items-center gap-1'>
                        <span className=' font-semibold text-green-500'>Contact : </span>
                        <p className='text-[18px]'>{t.providerEmail}</p>
                    </div>
                </div>
            </div>
        );
    };

    export default Provider;
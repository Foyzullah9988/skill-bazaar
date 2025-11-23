import React from 'react';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router';
import { IoMdArrowBack } from "react-icons/io";
import Form from './Form';
// import Form from '/Form'

const DetailsCard = ({ skill }) => {
    const { image, providerName, skillName, providerEmail, rating, price, slotsAvailable,category, description } = skill;
    return (
        <div className='p-6 container mx-auto'>
            <div className='flex justify-center items-center mb-2'>
                <img src={image} className='rounded-2xl h-[250px] sm:h-[400px] object-cover' alt="" />
            </div>
            <div>
                <h2 className='font-bold text-2xl'>{providerName}</h2>
                <h2>
                    <span className='font-semibold text-xl text-fuchsia-600'>Skill
                    </span> : <span className='font-medium text-[18px]'>{skillName}</span>
                </h2>
                <p>
                    <span className='font-semibold text-xl text-fuchsia-600'>Contact
                    </span> : <span className='font-medium text-[16px]'> {providerEmail}</span>
                </p>

            </div>
            <div className='flex justify-between  items-center text-xl font-medium'>
                <p className='text-green-500'>Skill Fee : {price}$</p>
                <p className='flex justify-center items-center gap-1 text-amber-500'><FaStar />
                    {rating}</p>

            </div>
            <div className='flex justify-between items-center mt-1  font-medium gap-1'>
                <div>
                    <span className='font-semibold text-xl text-fuchsia-600'>Seats Available </span>  :  <span className='font-semibold text-red-600 text-xl'> {slotsAvailable}</span>
                </div>
                <p className='bg-red-200 p-2 rounded-2xl '>{category}</p>
            </div>
            <div>
                <p className='font-semibold text-xl mt-2'>Description</p>
                <p className=''>{description}</p>
            </div>
            <div>
                
                <Form/>
            </div>
            <div className='mt-3'>
                <Link to={'/'} className=' btn flex justify-center items-center bg-teal-500 text-white  font-medium'><IoMdArrowBack />
                    Back to home</Link>
            </div>
        </div>
    );
};

export default DetailsCard;
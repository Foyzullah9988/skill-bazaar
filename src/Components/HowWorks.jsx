import React from 'react';
import { FcProcess } from "react-icons/fc";

const HowWorks = () => {

    const steps = [
        {
            id: 1,
            title: "Step 1: Sign Up",
            description: "Create your free account in just a few clicks.",
        },
        {
            id: 2,
            title: "Step 2: Choose a Provider",
            description: "Browse our list of verified skilled teachers.",
        },
        {
            id: 3,
            title: "Step 3: Book an Appointment",
            description: "Pick your preferred time and confirm your booking.",
        },
        {
            id: 4,
            title: "Step 4: Get Your Service",
            description: "Meet your provider and get the best care possible.",
        },
    ];
    return (
        <div className='bg-base-200 rounded-xl p-4 mt-9'>
            <div className='flex justify-center mb-3 items-center gap-2 '>
                <h2 className='text-center font-bold text-xl '>How it Works </h2>
                <span className='text-red-500'><FcProcess size={20} /></span>
            </div>



            <div className=' space-y-3 '>
                {
                    steps.map(step => <div className='space-y-1' key={step.id}>
                        <div className='w-[60%]  bg-base-300 p-2 rounded-xl mx-auto text-center'>
                            <h2 className='text-[18px] font-medium'>{step.title}</h2>
                            <p>{step.description}</p>
                        </div>
                    </div>)
                }
            </div>


        </div>
    );
};

export default HowWorks;
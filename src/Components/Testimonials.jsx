import React from 'react';
import { FaStar } from 'react-icons/fa';

const Testimonials = () => {
    const reviews = [
        {
            name: "Ava Martinez",
            role: "Graphic Designer",
            feedback: "This platform helped me showcase my portfolio and land great projects. Love the experience!",
            image: "https://cdn.pixabay.com/photo/2019/10/10/18/51/smartphone-4540273_1280.jpg"
        },
        {
            name: "Liam Anderson",
            role: "Frontend Developer",
            feedback: "Easy to use and full of great opportunities. The matching system really works!",
            image: "https://cdn.pixabay.com/photo/2022/11/20/15/47/portrait-7604619_1280.jpg"
        },
        {
            name: "Noah Anderson",
            role: "Startup Founder",
            feedback: "I found the perfect page for learn skill. Highly efficient!",
            image: "https://cdn.pixabay.com/photo/2017/08/01/08/07/sea-2563389_1280.jpg"
        }
    ];
    return (
        <div className='my-8 bg-base-300 p-4 rounded-2xl'>

            <div className='container mx-auto'>
                <h2 className='font-bold text-2xl text-center '>What Our Users Say</h2>
                <div>
                    {
                        reviews.map((re,index) => <div className='bg-base-100 space-y-2 mt-3 p-4 rounded-xl
                        ' key={index}>
                            <div>
                                <img className='w-12 h-12 rounded-full' src={re.image} alt="" />
                            </div>
                            <div className='space-y-2'>
                                
                                <h2 className='font-bold text-[17px]'>{re.name}</h2>
                                
                                <p className='font-medium'>{re.role}</p>
                                <p className='text-amber-500 flex'><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></p>
                                <p>{re.feedback}</p>
                            </div>
                        </div>)
                    }
                </div>
            </div>
        </div>
    );
};

export default Testimonials;
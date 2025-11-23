import Aos from 'aos';
import React, { useEffect, useState } from 'react';
import { FaStar } from 'react-icons/fa';
import 'aos/dist/aos.css'
import { Link } from 'react-router';

const Skills = () => {
    const [skill, setSkill] = useState([])
    useEffect(() => {
        fetch('/skill.json')
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                setSkill(data)
            })
            .catch(err => console.log('skill err', err))
    }, [])
    useEffect(() => {
        Aos.init({ duration: 2000 })
    }, [])

    return (
        <div className='p-5'>
            <h2 className='my-4 font-bold text-xl'>All Skills</h2>

            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'>
                {
                    skill.map(data => <div key={data.skillId}
                        data-aos="fade-up"

                        className='bg-base-200 rounded-xl p-2 shadow-md hover:scale-105 overflow-hidden duration-1000 '>
                        <div className=' '>
                            <img className='rounded-xl' src={data.image} alt="" />
                        </div>
                        <h2 className='font-semibold px-3 pt-2 text-[#E9967A]'>{data.skillName}</h2>
                        <div className='flex justify-between p-3'>
                            <p className='flex justify-center items-center  gap-1 font-medium'>Price: <span className='text-green-400'>{data.price}$</span></p>
                            <div className='flex justify-center items-center text-amber-400 gap-1 font-medium'>
                                <FaStar />
                                <div>
                                    <span>{data.rating}</span>
                                </div>
                            </div>
                        </div>
                        <div className='flex justify-end items-center'>
                            <Link to={`/skill-details/${data.skillId}`} className='btn text'>View Details</Link>
                        </div>
                    </div>)
                }

            </div>
        </div>


    );
};

export default Skills;
import React, { useEffect, useState } from 'react';
// import 'swiper/css';
import 'swiper/css'
import 'swiper/css/navigation'
import { Autoplay, Navigation } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

const Hero = () => {

    const [skillSlide, setSkillSlide] = useState([])
    useEffect(() => {
        fetch('/skill.json')
            .then(res => res.json())
            .then(data =>  setSkillSlide(data))
            .catch(err => console.log('slide err', err))
    }, [])
    const bestSkill = skillSlide.slice(2,7)

    return (
        <div>
            <h2  className='mt-4 font-bold text-2xl'>Trending Features</h2>
            {
                bestSkill.length > 0
                &&
                <Swiper
                    spaceBetween={30}
                    slidesPerView={1}
                    autoplay={{ delay: 2500 }}
                    navigation={true}
                    modules={[Navigation, Autoplay]}
                    loop={true}
                    className="mySwiper">
                    {
                        bestSkill.map(data =>

                            <SwiperSlide key={data.skillId}>
                                <div className='p-6 relative'>
                                    <img src={data.image} alt="" className=' rounded-2xl h-[480px] w-full object-cover' />
                                </div>
                                <div className='absolute bottom-2  text-amber-50 left-2 p-6'>
                                    <h2 className='font-bold md:text-2xl text-[#F08080]'>{data.skillName}</h2>
                                    <p className='font-normal  md:font-medium'>{data.description}</p>
                                </div>
                            </SwiperSlide>


                        )
                    }
                </Swiper >
            }


        </div >
    );

};

export default Hero;
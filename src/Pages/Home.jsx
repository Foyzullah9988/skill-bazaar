import React from 'react';
import Skills from '../Components/Skills';
import Hero from '../Components/hero';
import TopProviders from '../Components/TopProviders';
import HowWorks from '../Components/HowWorks';
import Testimonials from '../Components/Testimonials';

const Home = () => {
    return (
        <div>
            <div>
                <Hero />
            </div>
            <Skills />
            <div>
                <TopProviders/>
            </div>
            <div>
                <HowWorks/>
            </div>
            <Testimonials/>
        </div>
    );
};

export default Home;
import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';
import Hero from '../Components/hero';

const HomeLayout = () => {
    return (
        <div className='flex flex-col min-h-screen '>
            <div>
                <Navbar />
            </div>
            
            <div className='flex-1 container mx-auto'>
                <Outlet/>
            </div>
            <div>
                <Footer/>
            </div>
        </div>
    );
};

export default HomeLayout;
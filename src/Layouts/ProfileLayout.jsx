import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';

const ProfileLayout = () => {
    return (
        <div className='flex flex-col min-h-screen  '>

            <div>
                <Navbar />
            </div>
            <div className='flex-1 shadow-lg container mx-auto py-4'>
                <Outlet />
            </div>
            <div>
                <Footer />
            </div>
        </div>
    );
};

export default ProfileLayout;
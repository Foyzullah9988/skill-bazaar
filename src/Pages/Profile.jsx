import React, { useContext } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { SiGmail } from "react-icons/si";
import { MdPerson } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { Link } from 'react-router';



const Profile = () => {
    const { user, loading } = useContext(AuthContext);
    // console.log(user);

    if (loading) return;
    return (
        <div className='mt-24 relative h-full flex justify-evenly items-center flex-col sm:flex-row  p-3 rounded-2xl'>
            <Link to={'/profile/edit-profile'} className=' absolute -top-22 lg:top-3 right-3 flex justify-center items-center btn btn-success'>
                <span className='font-medium'>Edit Profile</span>
                <span><CiEdit size={20} /></span>
            </Link>
            <div className='flex justify-center items-center flex-col   gap-2'>
                <img src={user?.photoURL} className='h-36 md:h-52 w-36 md:w-52  rounded-full object-cover' alt="" />


            </div>
            <div className='flex justify-center items-center flex-col gap-5 mt-6 sm:mt-0 bg-base-300 p-4 rounded-xl h-36 md:h-52 '>
                <div className='flex justify-center items-center gap-2'>
                    <p className='text-xl font-semibold'>{user.displayName}</p>

                </div>
                <p className='text-xl font-semibold flex justify-center items-center gap-2'><span className='text-fuchsia-700'><SiGmail /></span>
                    <span>{user.email}</span>
                </p>
            </div>
            <div>

            </div>
        </div>
    );

};

export default Profile;
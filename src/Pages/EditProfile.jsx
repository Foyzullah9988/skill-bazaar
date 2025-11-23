import React, { use } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';

const EditProfile = () => {
    const navigate = useNavigate()
    const { user, setUser, updateUser, loading } = use(AuthContext);
    if (loading) return;

    const handleEdit = (e) => {
        e.preventDefault()
        const name = e.target.name.value || user?.displayName;
        const img = e.target.img.value||user?.photoURL;
        updateUser({
            displayName: name,
            photoURL: img
        }).then(() => {
            setUser({
                ...user,
                displayName: name,
                photoURL: img
            })
            toast.success('Profile Updated')
            navigate('/profile')
        }).catch(err => {
            console.log(err.message);
            setUser(user)
        })



    }
    return (
        <div className=' justify-center items-center flex-col h-11/12 grid grid-rows-2'>
            <div className=''>

            </div>
            <form onSubmit={handleEdit} className='w-full'>
                <fieldset className="fieldset ">
                    <label className="label">Enter name for change</label>
                    <input type="text" className="input" placeholder="Name"  name='name' />
                    <label className="label">Enter image url for change image</label>
                    <input type="text" className="input" placeholder="ImageURL"  name='img' />
                    <div className='flex justify-center items-center'>
                        <button type='submit' className="btn w-36 mt-4 btn-neutral">Update Profile</button>
                    </div>
                </fieldset>
            </form>

        </div>
    );
};

export default EditProfile;
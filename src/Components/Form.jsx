import React from 'react';
import toast from 'react-hot-toast';

const Form = () => {
    const handleBookSession = (e) => {
        e.preventDefault();
        e.target.reset()
        toast.success('Session Booked')

    }
    return (
        <div>
            <div className="hero  ">
                <div className="hero-content w-[80%] lg:w-[60%]">

                    <div className="card bg-base-100 w-full shadow-2xl">
                        <form onSubmit={handleBookSession} className="card-body">
                            <h2 className='text-xl font-medium text-center'>Fill the form for book this Session </h2>
                            <fieldset className="fieldset">
                                <label className="label">Name</label>
                                <input type="Name" className="input w-full" placeholder="Name" required />
                                <label className="label">Email</label>
                                <input type="email" className="input w-full" placeholder="Email" required />
                                <button type='submit' className="btn btn-neutral mt-4">Submit</button>
                            </fieldset>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Form;
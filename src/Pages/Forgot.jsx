import React, { use, useEffect, useRef } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import toast from 'react-hot-toast';
import { useLocation } from 'react-router';

const Forgot = () => {
    const { resetPassword } = use(AuthContext)
    const location = useLocation()
    const emailRef = useRef()
    useEffect(() => {
        const loginPage = location.state?.email;

        
        if (loginPage) {
            emailRef.current.value = loginPage
        }
    }, [location])
    const handleforget = () => {
        const email = emailRef.current.value;
        if (!email) {

            toast('Please enter a Email')
            return
        }
            resetPassword(email)
                .then(() => {
                    
                    window.open('https://mail.google.com/')
                }).catch(err => {
                    console.log(err.message);
                })
        }
    
    return (
        <div>
            <div className="hero ">
                <div className="hero-content w-[80%] lg:w-[60%] flex-col ">
                   
                    <div className="text-center lg:text-left">

                    </div>
                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl ">
                        <div className="card-body ">
                            <fieldset className="fieldset">
                                <label className="label">Email</label>
                                <input ref={emailRef} type="email" className="input" placeholder="Email" />

                                <div className=''>
                                    <button className='btn btn-accent w-44' onClick={handleforget}>Reset Password</button>
                                </div>
                                
                            </fieldset>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Forgot;
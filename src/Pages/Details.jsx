import React, { useEffect, useState } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import DetailsCard from '../Components/DetailsCard';
import { useLoaderData, useParams } from 'react-router';
// import Form from '../Components/Form';

const Details = () => {
    const data = useLoaderData();
    // console.log(data);
    const { id } = useParams();
    const [skill, setSkill] = useState({})
    // console.log(id, data,skill);
    useEffect(() => {
        const skillDetails = data.find(d => d.skillId == id);
        setSkill(skillDetails)
    }, [id,data])
    return (
        <div className='bg-base-100'>
            <div>
                <Navbar />
            </div>
            <DetailsCard skill={skill}/>
            {/* <div>
                <Form/>
            </div> */}
            <div>
                <Footer/>
            </div>

        </div>
    );
};

export default Details;
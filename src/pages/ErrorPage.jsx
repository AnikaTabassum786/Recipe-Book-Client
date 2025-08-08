import React from 'react';
import img from '../assets/error.jpg'

import { useNavigate } from 'react-router';

const ErrorPage = () => {
    const navigate = useNavigate()
    const handleChange=()=>{
        navigate('/')
    }
    return (
       <>
      
       <div className='my-8'>
         <div >
            <div className='flex justify-center items-center'>
            <img className='mt-4' src={img} alt="Page not found" />
            
        </div>
        <div className='my-4'><p className='text-2xl text-red-600 text-center'>Page Not Found</p></div>
        </div>

        <div className='flex justify-center items-center hover:scale-95 duration-300'><button onClick={handleChange} className='btn text-white bg-black'>Home Page</button></div>
       </div>
       
       </>
    );
};

export default ErrorPage;
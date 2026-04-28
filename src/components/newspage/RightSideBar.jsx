import React from 'react';
import { FaFacebook, FaGoogle } from 'react-icons/fa';

const RightSideBar = () => {
    return (
        <div className='flex flex-col gap-2'>
            <h2>Login with</h2>
            <button className='btn btn-outline'> <FaGoogle />Login with Google</button>
            <button className='btn btn-outline'><FaFacebook />Login with Facebook</button>
        </div>
    );
};

export default RightSideBar;
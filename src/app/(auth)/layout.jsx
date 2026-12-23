import Navbar from '@/component/navbar';
import React from 'react';
import { ToastContainer } from 'react-toastify';

const AuthLayout = ({children}) => {
    return (
        <div>

            <Navbar/>
            {children}
               <ToastContainer position="top-center" autoClose={3000} />
        </div>
    );
};

export default AuthLayout;
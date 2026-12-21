import Navbar from '@/component/navbar';
import React from 'react';

const AuthLayout = ({children}) => {
    return (
        <div>

            <Navbar/>
            {children}
        </div>
    );
};

export default AuthLayout;
import Banner from '@/component/Banner';
import Footer from '@/component/Footer';
import Navbar from '@/component/navbar';
import React from 'react';

const MainLayout= ({children}) => {
    return (
        <div>
            <Navbar/>
            <Banner/>
            {children}
            <Footer/>
        </div>
    );
};

export default MainLayout;
import React from 'react';
import Header from "../Header/Header.jsx";
import {Outlet} from "react-router-dom";
import Footer from "../Footer/Footer.jsx";
import BannerImage from "../BannerImage/BannerImage.jsx";
import DeveloperServerBanner from "../../assets/images/banner/DeveloperServerBanner.gif"


function Layout(props) {
    return (
        <>
            <div className="container mt-4">
                <BannerImage img={DeveloperServerBanner} />
            </div>
            <Header />
            <main className="overflow-x-hidden">
                <Outlet />
            </main>
            <Footer />
        </>
    );
}

export default Layout;
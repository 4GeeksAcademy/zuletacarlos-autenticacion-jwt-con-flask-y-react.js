import React from "react";
import { Outlet } from "react-router-dom";
import injectContext from "../store/appContext";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

const Layout = () => {
    return (
        <div>
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    );
};

export default injectContext(Layout);
import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./index.css";

export const Layout = ({ children, industry = false }) => (
    <div className="site">
        <Navbar industry={industry} />
        <main>{children}</main>
        <Footer />
    </div>
);

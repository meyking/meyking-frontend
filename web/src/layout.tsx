import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./index.css";

export const Layout = ({ children }) => (
    <div className="site">
        <Navbar />
        <main>{children}</main>
        <Footer />
    </div>
);

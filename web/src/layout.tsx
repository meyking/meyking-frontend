import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./index.css";

export const Layout = ({ children }) => (
    <>
        <Navbar />
        <main>{children}</main>
        <Footer />
    </>
);

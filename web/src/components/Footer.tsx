import React from "react";
import { Link } from "gatsby";

export default function Footer() {
    return (
        <footer>
            <span>© Meyking Enterprise Inc. {new Date().getFullYear()}</span>
            <a href="tel:+15147318868">514 731-8868</a>
            <a href="mailto:info@meyking.com">info@meyking.com</a>
            <Link to="/contact-us/">Contact us ↗</Link>
        </footer>
    );
}

import React from "react";
import { Link } from "gatsby";
import { Layout } from "../layout";
import { LinkButton } from "../components/Button";

export default function NotFound() {
    return (
        <Layout>
            <div className="wrap page copy">
                <h1>Page not found</h1>
                <p>This link may be out of date. Browse our <Link to="/category/paper-bag/">paper bags</Link>,{" "}
                    <Link to="/category/paper-box/">paper boxes</Link> or{" "}
                    <Link to="/category/take-out-packaging/">takeout packaging</Link>.</p>
                <p>If you have an item number, <Link to="/contact-us/">send it to us</Link> and we can help you find the product.</p>
                <p><LinkButton to="/products/">Browse all products</LinkButton></p>
                <Link to="/">Return to the homepage</Link>
            </div>
        </Layout>
    );
}

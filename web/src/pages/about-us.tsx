import React from "react";
import { Layout } from "../layout";
import { LinkButton } from "../components/Button";
import { Link } from "gatsby";

export default function About() {
    return (
        <Layout>
            <div className="wrap page copy">
                <h1>About Meyking Enterprise</h1>
                <p>Meyking Enterprise supplies custom packaging from Mont-Royal, Québec. Our catalogue includes paper shopping bags, rigid gift boxes, reusable bags, mailers and food packaging.</p>
                <h2>Planning an order</h2>
                <p>Browse the <Link to="/products/">product catalogue</Link> for an example close to your project. Each product page links to a quote request with its name and item code already filled in.</p>
                <p>Tell us what you are packing, how many units you need and where they will be delivered. If you have artwork or a drawing, you can attach it to the request.</p>
                <LinkButton to="/contact-us/">Contact our team</LinkButton>
            </div>
        </Layout>
    );
}

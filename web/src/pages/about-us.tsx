import React from "react";
import { Link } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";
import { Layout } from "../layout";

export default function About() {
    return (
        <Layout>
            <div className="split">
                <section>
                    <h1>About Meyking</h1>
                    <p>For more than 25 years, Meyking Enterprise has supplied custom packaging to businesses across Canada and the United States.</p>
                    <p>Our Montréal team works with retailers, bakeries and restaurants on paper bags, gift boxes and food packaging. Our clients have included Sephora, Pandora and Michael Kors.</p>
                    <Link className="action" to="/contact-us/">Contact us ↗</Link>
                </section>
                <StaticImage src="../images/hero-image.png" alt="Gift boxes with ribbon closures" />
            </div>
        </Layout>
    );
}

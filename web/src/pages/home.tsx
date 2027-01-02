import React from "react";
import { Link } from "gatsby";
import { Layout } from "../layout";
import Carousel from "../components/Carousel";

export default function Home() {
    return (
        <Layout>
            <Carousel>
                <section className="intro">
                    <div>
                        <h1>Custom packaging</h1>
                        <p>Based in Montréal, we supply retailers, bakeries and restaurants across Canada and the United States.</p>
                    </div>
                    <Link className="action" to="/products/">Explore products →</Link>
                </section>
            </Carousel>
        </Layout>
    );
}

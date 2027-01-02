import React from "react";
import { Link } from "gatsby";
import { Layout } from "../layout";
import ProductTile from "../components/ProductTile";

export default function ContainerPage({ pageContext: { name, products } }) {
    const illustrated = products.filter(item => item.image);
    const textOnly = products.filter(item => !item.image);
    return (
        <Layout>
            <div className="wrap page">
                <nav aria-label="Breadcrumb" className="breadcrumbs">
                    <Link to="/">Home</Link><Link to="/products/">All products</Link>
                </nav>
                <h1>{name}</h1>
                {illustrated.length > 0 && <div className="product-grid">
                    {illustrated.map(item => <ProductTile key={item.slug} item={item} />)}
                </div>}
                {textOnly.length > 0 && <section style={{ marginTop: "2.5rem" }}>
                    <h2>Product specifications without photos</h2>
                    <div className="product-grid">
                        {textOnly.map(item => <ProductTile key={item.slug} item={item} />)}
                    </div>
                </section>}
                {!products.length && <p>For options in this range, <Link to="/contact-us/">contact us</Link>.</p>}
            </div>
        </Layout>
    );
}

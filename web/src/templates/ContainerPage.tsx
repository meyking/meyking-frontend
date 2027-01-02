import React from "react";
import { Link } from "gatsby";
import { Layout } from "../layout";
import ProductTile from "../components/ProductTile";

export default function Products({ pageContext, location }) {
    const { products, name } = pageContext;
    const industry = location.pathname.startsWith("/industry/");
    return (
        <Layout>
            <Link className="back" to={industry ? "/products/?group=industry" : "/products/"}>
                ← {industry ? "All industries" : "All products"}
            </Link>
            <div className="intro"><h1>{name}</h1></div>
            {products?.length ? (
                <div className="tiles">
                    {products.map(({ product, image, slug }) => (
                        <ProductTile key={slug} title={product} image={image}
                            origin={{ path: location.pathname, name }} to={"/products/" + slug + "/"} />
                    ))}
                </div>
            ) : <Link className="action" to="/contact-us/">Ask about this packaging ↗</Link>}
        </Layout>
    );
}

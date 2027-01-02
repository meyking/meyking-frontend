import React from "react";
import { graphql, Link, useStaticQuery } from "gatsby";
import { Layout } from "../layout";
import ProductTile from "../components/ProductTile";

const query = graphql`
    query MyQuery {
        allSanityCategory(sort: { order: ASC, fields: title }) {
            edges {
                node {
                    title
                    slug {
                        current
                    }
                    thumbnail {
                        asset {
                            gatsbyImageData(aspectRatio: 1, fit: CROP)
                        }
                    }
                }
            }
        }
        allSanityIndustry(sort: { order: ASC, fields: title }) {
            edges {
                node {
                    title
                    slug {
                        current
                    }
                    thumbnail {
                        asset {
                            gatsbyImageData(aspectRatio: 1, fit: CROP)
                        }
                    }
                }
            }
        }
    }
`;

export default function Products({ location }) {
    const data = useStaticQuery(query);
    const industry = new URLSearchParams(location.search).get("group") === "industry";
    const collection = industry ? data.allSanityIndustry : data.allSanityCategory;
    const base = industry ? "/industry/" : "/category/";
    return (
        <Layout>
            <div className="intro">
                <h1>{industry ? "Industries" : "Products"}</h1>
                <Link className="action" to={industry ? "/products/" : "/products/?group=industry"}>
                    {industry ? "Browse by product" : "Browse by industry"} →
                </Link>
            </div>
            <div className="tiles">
                {collection.edges.map(({ node }) => node.slug?.current && (
                    <ProductTile key={node.slug.current} title={node.title}
                        image={node.thumbnail?.asset?.gatsbyImageData}
                        to={base + node.slug.current + "/"} />
                ))}
            </div>
        </Layout>
    );
}

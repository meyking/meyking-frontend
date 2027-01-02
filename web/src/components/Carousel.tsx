import React from "react";
import { graphql, useStaticQuery } from "gatsby";
import ProductTile from "./ProductTile";
import Slideshow from "./Slideshow";

const query = graphql`
    query Foo {
        allSanityCarousel {
            edges {
                node {
                    id
                    title
                    thumbnail {
                        asset {
                            gatsbyImageData(aspectRatio : 1,fit: CROP, placeholder: NONE)
                        }
                    }
                    product {
                        id
                        slug {
                            _key
                            _type
                            current
                        }
                    }
                }
            }
        }
    }
`;

export default function Carousel({ children }) {
    const data = useStaticQuery(query);
    const slides = data.allSanityCarousel.edges
        .map(({ node }) => node)
        .filter(node => node.thumbnail?.asset?.gatsbyImageData && node.product?.slug?.current);
    return (
        <>
            <Slideshow slides={slides} />
            {children}
            <div className="tiles">
                {slides.map(node => (
                    <ProductTile key={node.id} image={node.thumbnail.asset.gatsbyImageData}
                        title={node.title} to={"/products/" + node.product.slug.current + "/"} />
                ))}
            </div>
        </>
    );
}

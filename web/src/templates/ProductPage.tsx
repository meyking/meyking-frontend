import React from "react";
import { GatsbyImage } from "gatsby-plugin-image";
import { Link } from "gatsby";
import { makeStyles } from "@material-ui/styles";
import BlockContent from "@sanity/block-content-to-react";
import { Layout } from "../layout";

const useStyles = makeStyles({
    photo: { width: "100%", display: "block" },
    details: {
        alignSelf: "start", overflowWrap: "anywhere",
        "& p": { margin: "16px 0" },
        "& a": { marginTop: 16 },
    },
    category: { color: "#666", marginBottom: 12, fontSize: 14 },
    gallery: { gridColumn: 1, "& > div": { marginTop: 16 } },
});

export default function ProductPage({ pageContext }) {
    const classes = useStyles();
    const { thumbnail, product, Categories, _rawDescription, images } = pageContext;
    const main = thumbnail.asset.gatsbyImageData;
    const gallery = (images || []).map(image => image?.asset?.gatsbyImageData)
        .filter(image => image && (!main.images?.fallback?.src || image.images?.fallback?.src !== main.images.fallback.src));
    return (
        <Layout>
            <Link className="back" to="/products/">← All products</Link>
            <div className="split">
                <GatsbyImage className={classes.photo} image={main} alt={product} loading="eager" />
                <div className={classes.details}>
                    <div className={classes.category}>{Categories?.[0]?.title}</div>
                    <h1>{product}</h1>
                    {_rawDescription?.length > 0 && <BlockContent blocks={_rawDescription} />}
                    <Link to="/contact-us/" className="action" state={{ product }}>Request a quote ↗</Link>
                </div>
                {gallery.length > 0 && (
                    <div className={classes.gallery}>
                        {gallery.map((image, index) => (
                            <GatsbyImage key={index} image={image} className={classes.photo}
                                alt={product + ", view " + (index + 2)} />
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}

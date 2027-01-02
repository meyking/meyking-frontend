import React from "react";
import { GatsbyImage } from "gatsby-plugin-image";
import { Link } from "gatsby";
import { makeStyles } from "@material-ui/styles";
import BlockContent from "@sanity/block-content-to-react";
import { Layout } from "../layout";
import { LinkButton } from "../components/Button";
import ProductTile from "../components/ProductTile";

const useStyles = makeStyles({
    details: {
        display: "grid", gap: "clamp(1.5rem, 4vw, 4rem)",
        gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", alignItems: "start",
        "& > *": { minWidth: 0 },
        "@media (max-width: 760px)": { gridTemplateColumns: "minmax(0, 1fr)" },
    },
    image: { width: "100%", display: "block", marginBottom: ".8rem" },
    name: { color: "#476276", marginBottom: ".55rem" },
    quote: { borderBlock: "1px solid #cad8df", padding: "1.2rem 0", margin: "1.35rem 0",
        "& dl": { display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 2fr)",
            gap: ".6rem 1rem", fontSize: ".94rem", margin: "0 0 1.2rem" },
        "& dt": { fontWeight: 600 }, "& dd": { margin: 0 },
        "@media (max-width: 460px)": {
            "& dl": { display: "block" }, "& dd": { margin: ".1rem 0 .65rem" },
        },
    },
    body: { fontSize: "1rem", lineHeight: 1.65, overflowWrap: "anywhere",
        "& h2": { margin: "1.5rem 0 .65rem", fontSize: "1.3rem" },
        "& ul, & ol": { paddingLeft: "1.25rem" }, "& li": { marginBottom: ".4rem" },
        "& p": { marginBottom: ".75rem" } },
    more: { marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid #cad8df" },
});

export default function ProductPage({ pageContext: item }) {
    const classes = useStyles();
    return (
        <Layout>
            <article className="wrap page">
                <nav aria-label="Breadcrumb" className="breadcrumbs">
                    <Link to="/">Home</Link>
                    <Link to="/products/">All products</Link>
                    {item.parent && <Link to={item.parent.route}>{item.parent.name}</Link>}
                </nav>
                <div className={item.photos.length ? classes.details : "copy"}>
                    {item.photos.length > 0 && <div>
                        {item.photos.map((photo, i) => <GatsbyImage
                            key={photo.url} className={classes.image} image={photo.gatsbyImageData}
                            alt={i ? item.alt + ", view " + (i + 1) : item.alt}
                            loading={i === 0 ? "eager" : "lazy"} />)}
                    </div>}
                    <div>
                        <div className={classes.name}>{[item.category, item.code].filter(Boolean).join(" · ")}</div>
                        <h1>{item.label}</h1>
                        <div className={classes.quote}>
                            <dl>
                                <dt>Measurements to send</dt><dd>{item.sizing}</dd>
                                <dt>Minimum order (MOQ)</dt><dd>Ask for the minimum for your size, material and print design.</dd>
                                <dt>Lead time</dt><dd>Include your quantity, destination and required arrival date for a production and delivery estimate.</dd>
                            </dl>
                            <LinkButton to={item.quoteLink}>Request a quote</LinkButton>
                        </div>
                        <div className={classes.body}>
                            <BlockContent blocks={item._rawDescription} />
                        </div>
                    </div>
                </div>
                {item.related.length > 0 && <section className={classes.more}>
                    <h2>Related products</h2>
                    <div className="product-grid">
                        {item.related.map(card => <ProductTile key={card.slug} item={card} />)}
                    </div>
                </section>}
            </article>
        </Layout>
    );
}

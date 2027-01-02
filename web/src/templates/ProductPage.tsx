import React from "react";
import { GatsbyImage } from "gatsby-plugin-image";
import { Link } from "gatsby";
import { makeStyles } from "@material-ui/styles";
import BlockContent from "@sanity/block-content-to-react";
import { Layout } from "../layout";

const useStyles = makeStyles({
    photo: { alignSelf: "start", minHeight: 0, width: "100%", display: "block" },
    details: {
        alignSelf: "start", overflowWrap: "anywhere",
        "& p": { margin: "16px 0" },
        "& > a.quote": { margin: "4px 0 20px" },
    },
    category: { color: "#666", marginBottom: 12, fontSize: 14 },
    gallery: { gridColumn: 1, "& > div": { marginTop: 16 } },
});

export default function ProductPage({ pageContext, location }) {
    const classes = useStyles();
    const { thumbnail, product, Categories, _rawDescription, images } = pageContext;
    const [ready, setReady] = React.useState(false);
    React.useEffect(() => setReady(true), []);
    const origin = ready && location.state?.origin;
    const fromGroup = /^\/(category|industry)\/[^/]+\/?$/.test(origin?.path);
    const quote = <Link to="/contact-us/" className="quote" state={{ product }}>Request a quote ↗</Link>;
    const serializers = {
        marks: {
            link: ({ mark, children }) => /^(?:https?:\/\/(?:www\.)?meyking\.com)?\/contact-us\/?(?:[?#].*)?$/i.test(mark.href)
                ? <Link className="action" to="/contact-us/" state={{ product }}>{children}</Link>
                : <a className="action" href={mark.href}>{children}</a>,
        },
    };
    const main = thumbnail.asset.gatsbyImageData;
    const gallery = (images || []).map(image => image?.asset?.gatsbyImageData)
        .filter(image => image && (!main.images?.fallback?.src || image.images?.fallback?.src !== main.images.fallback.src));
    return (
        <Layout>
            <Link className="back" to={fromGroup ? origin.path : "/products/"}>
                ← {fromGroup ? origin.name : "All products"}
            </Link>
            <div className="split">
                <GatsbyImage className={classes.photo} image={main}
                    style={pageContext.slug.startsWith("pbx503-") ? { aspectRatio: "1.6" } : undefined}
                    objectPosition="center bottom" alt={product} loading="eager" />
                <div className={classes.details}>
                    <div className={classes.category}>{Categories?.[0]?.title}</div>
                    <h1>{product}</h1>
                    {quote}
                    {_rawDescription?.length > 0 && <>
                        <BlockContent blocks={_rawDescription} serializers={serializers} />
                        {quote}
                    </>}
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

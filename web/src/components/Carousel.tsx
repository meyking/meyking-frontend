import React, { useRef } from "react";
import { makeStyles } from "@material-ui/styles";
import { graphql, useStaticQuery } from "gatsby";
import ProductTile from "./ProductTile";
import { correctSlug } from "../catalogue";
import { productParts } from "../seo";

const query = graphql`
    query HomeExamples {
        allSanityCarousel {
            nodes {
                thumbnail { asset { url } }
                product {
                    product
                    slug { current }
                    thumbnail { asset { gatsbyImageData(aspectRatio: 1, fit: CROP) } }
                    images { asset { gatsbyImageData(aspectRatio: 1, fit: CROP) } }
                }
            }
        }
    }
`;
const useStyles = makeStyles({
    heading: { display: "flex", alignItems: "center", gap: ".65rem", marginBottom: "1.5rem",
        "& h2": { margin: 0 },
        "&::after": { content: '""', height: 1, flex: 1, background: "#b1c6d0", order: 1 },
        "& button": { order: 2, border: "1px solid #9ab2c0", color: "inherit", background: "#fff",
            width: "2.75rem", height: "2.75rem", fontSize: "1.4rem", cursor: "pointer" },
        "& button:hover": { background: "#eef4f6" } },
    row: { display: "grid", gap: "1.5rem", gridAutoFlow: "column", gridAutoColumns: "calc((100% - 3rem) / 3)",
        overflowX: "auto", scrollSnapType: "x mandatory", padding: ".35rem .35rem 1rem",
        "& a": { scrollSnapAlign: "start" },
        "@media (max-width: 900px)": { gridAutoColumns: "calc((100% - 1.5rem) / 2)" },
        "@media (max-width: 580px)": { gridAutoColumns: "100%" } },
});

export default function Carousel() {
    const classes = useStyles();
    const data = useStaticQuery(query);
    const seen = new Set();
    const row = useRef<HTMLDivElement>(null);
    const cards = [];
    for (const slide of data.allSanityCarousel.nodes) {
        const node = slide.product;
        const slug = correctSlug(node?.slug?.current);
        if (!slide.thumbnail?.asset || !slug || !node.product || seen.has(slug)) continue;
        const image = node.thumbnail?.asset?.gatsbyImageData ||
            node.images?.find(photo => photo?.asset?.gatsbyImageData)?.asset.gatsbyImageData;
        if (!image) continue;
        seen.add(slug);
        const { code, label } = productParts(node.product);
        const name = code === "PBX702" ? "Teardrop gift box" : label;
        cards.push({ code, label: name, slug, image, alt: name + " " + code });
    }
    function move(direction: number) {
        const el = row.current;
        if (!el) return;
        const end = el.scrollWidth - el.clientWidth;
        if (direction > 0 && el.scrollLeft >= end - 2) el.scrollLeft = 0;
        else if (direction < 0 && el.scrollLeft <= 2) el.scrollLeft = end;
        else el.scrollBy({ left: el.clientWidth * direction });
    }
    if (!cards.length) return null;
    return (
        <section className="wrap page">
            <div className={classes.heading}>
                <h2>Our products</h2>
                <button aria-label="Previous products" onClick={() => move(-1)}>←</button>
                <button aria-label="Next products" onClick={() => move(1)}>→</button>
            </div>
            <div ref={row} className={classes.row}>
                {cards.map(item => <ProductTile key={item.slug} item={item} />)}
            </div>
        </section>
    );
}

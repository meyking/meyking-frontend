import React, { useState } from "react";
import { Link } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import { makeStyles } from "@material-ui/styles";

const useStyles = makeStyles({
    stage: {
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "#e8e4de", aspectRatio: "3.05", overflow: "hidden",
        "& a": { flex: "0 0 32%", display: "block", position: "relative" },
        "& a:focus-visible": { outlineOffset: -5 },
        "& a:hover, & a:focus-visible": { zIndex: 1 },
        "& a:nth-child(2)": { flexBasis: "36%" },
        "& a:only-child": { flexBasis: "32%" },
    },
    photo: { display: "block", width: "100%" },
    controls: {
        display: "flex", alignItems: "center", minHeight: 52,
        fontSize: 15, fontVariantNumeric: "tabular-nums",
        "& span": { marginRight: 24 },
        "& button:first-of-type": { marginLeft: "auto" },
        "&& button": { width: 48, fontSize: 24 },
    },
    "@media (max-width:780px)": {
        stage: {
            aspectRatio: "1.8",
            "& a, & a:nth-child(2)": { flexBasis: "50%" },
            "& a:nth-child(n+3)": { display: "none" },
            "& a:only-child": { flexBasis: "55%" },
        },
        controls: {
            fontSize: 13,
            "& span": { marginRight: 10 },
            "&& button": { width: 40, fontSize: 21 },
        },
    },
});

// Group transparent product photographs by their stable catalogue slugs.
// Missing products drop out independently. All slides remain in the grid.
const groups = [
    { name: "Gift packaging", codes: ["pbx905", "pbx503", "pbx702"] },
    { name: "Tea and chocolate", codes: ["pbx203", "pbx701"] },
    { name: "Wine packaging", codes: ["pbx903", "pbx905"] },
    { name: "Specialty boxes", codes: ["pbx704", "pbx705", "pbx510"] },
];

export default function Slideshow({ slides }) {
    const classes = useStyles();
    const [index, setIndex] = useState(0);
    const scenes = groups.map(({ name, codes }) => ({
        name,
        items: codes.map(code => slides.find(item =>
            item.product.slug.current.startsWith(code + "-")
        )).filter(Boolean),
    })).filter(scene => scene.items.length);
    if (!scenes.length && slides.length) {
        scenes.push({ name: slides[0].title, items: [slides[0]] });
    }
    if (!scenes.length) return null;
    const current = index % scenes.length;
    const scene = scenes[current];
    const step = (amount: number) => setIndex(i => (i + amount + scenes.length) % scenes.length);
    return (
        <section aria-label="Featured packaging">
            <div className={classes.stage}>
                {scene.items.map(item => (
                    <Link key={item.id} to={"/products/" + item.product.slug.current + "/"}>
                        <GatsbyImage className={classes.photo} image={item.thumbnail.asset.gatsbyImageData}
                            alt={item.title} loading="eager" />
                    </Link>
                ))}
            </div>
            <div className={classes.controls}>
                <span>{String(current + 1).padStart(2, "0")}　/　{String(scenes.length).padStart(2, "0")}</span>
                <div aria-live="polite">{scene.name}</div>
                {scenes.length > 1 && <>
                    <button type="button" aria-label="Previous group" onClick={() => step(-1)}>←</button>
                    <button type="button" aria-label="Next group" onClick={() => step(1)}>→</button>
                </>}
            </div>
        </section>
    );
}

import React from "react";
import { makeStyles } from "@material-ui/styles";
import { StaticImage } from "gatsby-plugin-image";
import { LinkButton } from "./Button";

const useStyles = makeStyles({
    root: { background: "#eef4f6" },
    hero: { display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, .9fr)", alignItems: "center",
        gap: "4vw", paddingBlock: "clamp(2rem, 4vw, 4rem)",
        "& h1": { fontSize: "clamp(2rem, 4.5vw, 4rem)" },
        "& p": { maxWidth: "32rem", marginBottom: "1.5rem", fontSize: "1.12rem" },
        "@media (max-width: 700px)": { gridTemplateColumns: "minmax(0, 1fr)", gap: "1.6rem",
            "& p": { fontSize: "1rem" }, "& > :last-child": { maxWidth: "310px", justifySelf: "center" } },
    },
});

export default function Banner() {
    const classes = useStyles();
    return (
        <section className={classes.root}>
            <div className={"wrap " + classes.hero}>
                <div>
                    <h1>Custom packaging from Meyking Enterprise</h1>
                    <p>Browse bags, boxes and food packaging. Choose an example to request pricing for your size, quantity and artwork.</p>
                    <LinkButton to="/products/">Explore all products</LinkButton>
                </div>
                <StaticImage src="../images/hero-image.png" alt="Gold and black gift boxes with matching ribbon bows"
                    placeholder="blurred" loading="eager" />
            </div>
        </section>
    );
}

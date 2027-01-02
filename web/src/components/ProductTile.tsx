import React from "react";
import { Link } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import { makeStyles } from "@material-ui/styles";

const useStyles = makeStyles({
    link: { display: "block", color: "inherit", textDecoration: "none", minWidth: 0,
        "&:hover strong, &:focus-visible strong": { textDecoration: "underline", textUnderlineOffset: ".2em" },
        "& strong": { display: "block", fontSize: "clamp(1rem, 1.4vw, 1.18rem)", fontWeight: 500, lineHeight: 1.4 },
        "& small": { display: "block", color: "#486273", marginTop: ".25rem" },
    },
    photo: { display: "block", width: "100%", aspectRatio: "1", background: "#f4f7f8",
        marginBottom: ".85rem", "& img": { width: "100%" } },
    text: { borderTop: "2px solid #6da0bb", padding: "1rem 0", alignSelf: "start" },
});

export default function ProductTile({ item }) {
    const classes = useStyles();
    return (
        <Link to={item.route || "/products/" + item.slug + "/"}
            className={classes.link + (item.image ? "" : " " + classes.text)}>
            {item.image && <GatsbyImage image={item.image} alt={item.alt} className={classes.photo} />}
            <strong>{item.name || item.label}</strong>
            <small>{item.code || (item.count ? item.count + (item.count === 1 ? " product" : " products") : "")}</small>
            {!item.image && <small>View specifications</small>}
        </Link>
    );
}

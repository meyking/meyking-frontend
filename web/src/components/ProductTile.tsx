import React from "react";
import { Link } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";

export default function ProductTile({ image, title, to, origin = undefined }) {
    if (!image) return null;
    return (
        <Link to={to} state={origin ? { origin } : undefined}>
            <GatsbyImage className="tile-photo" image={image} alt="" />
            {title}
        </Link>
    );
}

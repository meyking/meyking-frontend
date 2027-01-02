import React from "react";
import { Link } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";

export default function ProductTile({ image, title, to }) {
    if (!image) return null;
    return (
        <Link to={to}>
            <GatsbyImage className="tile-photo" image={image} alt="" />
            {title}
        </Link>
    );
}

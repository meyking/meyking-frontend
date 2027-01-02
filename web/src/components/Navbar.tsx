import React, { useState } from "react";
import { Link } from "gatsby";
import { makeStyles } from "@material-ui/core/styles";
import logo from "../images/logo.png";
import MenuIcon from "@material-ui/icons/Menu";
import UnderlinableLink from "./UnderlinableLink";

const links = [
    ["Home", "/"], ["Products", "/products/"],
    ["About us", "/about-us/"], ["Contact us", "/contact-us/"],
];
const useStyles = makeStyles({
    root: { borderBottom: "1px solid #d5e0e6" },
    bar: { display: "flex", flexWrap: "wrap", alignItems: "center",
        justifyContent: "space-between", padding: ".85rem 0" },
    logo: {
        display: "flex", flexDirection: "column", alignItems: "center", fontSize: ".8rem",
        fontWeight: 600, color: "#173e55", textDecoration: "none", letterSpacing: ".1em",
        "& img": { width: 58, height: "auto" },
    },
    menu: { display: "none", background: "none", color: "inherit", padding: ".65rem",
        border: "1px solid #b2c5cf", cursor: "pointer", lineHeight: 0 },
    links: { display: "flex", alignItems: "center", fontSize: ".9rem" },
    "@media (max-width: 800px)": {
        menu: { display: "block" },
        links: { display: "none", width: "100%", flexDirection: "column", paddingTop: ".5rem",
            "&.open": { display: "flex" }, "& > div": { padding: ".65rem" } },
        logo: { "& img": { width: 46 } },
    },
});

export default function Navbar() {
    const classes = useStyles();
    const [opened, setOpened] = useState(false);
    return (
        <header className={classes.root}>
            <div className={"wrap " + classes.bar}>
                <Link to="/" className={classes.logo} aria-label="Meyking Enterprise home">
                    <img src={logo} alt="Meyking Enterprise" />
                    <span aria-hidden="true">MEYKING</span>
                </Link>
                <button type="button" className={classes.menu} aria-label="Menu" aria-expanded={opened}
                    aria-controls="primary" onClick={() => setOpened(!opened)}><MenuIcon /></button>
                <nav aria-label="Main" id="primary" className={classes.links + (opened ? " open" : "")}>
                    {links.map(([label, to]) => (
                        <UnderlinableLink key={to} to={to} onClick={() => setOpened(false)}>{label}</UnderlinableLink>
                    ))}
                </nav>
            </div>
        </header>
    );
}

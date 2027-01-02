import React, { useRef, useState } from "react";
import { Link } from "gatsby";
import { makeStyles } from "@material-ui/styles";
import logo from "../images/logo.png";

const useStyles = makeStyles({
    bar: {
        position: "relative", display: "flex", alignItems: "center",
        justifyContent: "space-between", height: 82, zIndex: 5,
    },
    brand: {
        display: "flex", gap: 10, alignItems: "center", fontSize: 26,
        letterSpacing: "-.025em",
        "& img": { width: 47 },
    },
    menu: { display: "none" },
    links: { display: "flex", alignItems: "center", gap: "clamp(22px, 3vw, 54px)" },
    "@media (max-width:780px)": {
        bar: { height: 67 },
        brand: { fontSize: 22, "& img": { width: 38 } },
        menu: { display: "block" },
        links: {
            display: "none", background: "white", position: "absolute",
            top: "100%", left: 0, right: 0, paddingBottom: 16,
            "&[data-open=true]": { display: "block" },
            "& a": { display: "block", padding: "12px 0" },
        },
    },
});

export default function Navbar({ industry }) {
    const classes = useStyles();
    const [open, setOpen] = useState(false);
    const button = useRef<HTMLButtonElement>(null);
    const close = () => setOpen(false);
    return (
        <header className={classes.bar} onKeyDown={event => {
            if (event.key === "Escape" && open) {
                close();
                button.current?.focus();
            }
        }}>
            <Link to="/" className={classes.brand} onClick={close}>
                <img src={logo} alt="" />Meyking
            </Link>
            <button type="button" className={classes.menu} ref={button}
                aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
                {open ? "Close" : "Menu"}
            </button>
            <nav className={classes.links} id="navigation" data-open={String(open)} onClick={close}>
                <Link getProps={({ isCurrent }) => ({ "aria-current": isCurrent && !industry ? "page" : undefined })} to="/products/">Products</Link>
                <Link getProps={() => ({ "aria-current": industry ? "page" : undefined })} to="/products/?group=industry">Industries</Link>
                <Link to="/about-us/">About us</Link>
                <Link className="quote" to="/contact-us/">Request a quote ↗</Link>
            </nav>
        </header>
    );
}

import React from "react";
import { Link } from "gatsby";
import { makeStyles } from "@material-ui/styles";

const useStyles = makeStyles({
    footer: { marginTop: "4rem", padding: "2.25rem 0", background: "#eef4f6",
        borderTop: "1px solid #d5e0e6", fontSize: ".92rem" },
    row: { display: "flex", flexWrap: "wrap", gap: ".65rem 1.25rem", alignItems: "baseline",
        "& a": { color: "#23495e" }, "& + div": { marginTop: "1.25rem" } },
});

export default function Footer() {
    const classes = useStyles();
    return (
        <footer className={classes.footer}>
            <div className="wrap">
                <nav className={classes.row} aria-label="Customer information">
                    <Link to="/faq/">FAQ</Link>
                    <Link to="/shipping/">Shipping</Link>
                    <Link to="/returns/">Returns</Link>
                    <Link to="/privacy/">Privacy</Link>
                    <Link to="/terms/">Terms</Link>
                    <Link to="/contact-us/">Contact us</Link>
                </nav>
                <div className={classes.row}>
                    <span>© {new Date().getFullYear()} Meyking Enterprise</span>
                    <a href="tel:+15147318868">+1 514 731-8868</a>
                    <a href="mailto:info@meyking.com">info@meyking.com</a>
                </div>
            </div>
        </footer>
    );
}

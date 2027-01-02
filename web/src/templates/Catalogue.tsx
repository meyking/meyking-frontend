import React, { useState } from "react";
import { Layout } from "../layout";
import ProductTile from "../components/ProductTile";
import { makeStyles } from "@material-ui/styles";

const useStyles = makeStyles({
    header: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline",
        gap: ".5rem 1rem", marginBottom: "1.5rem",
        "& select": { font: "inherit", marginLeft: ".75rem", background: "#fff",
            color: "inherit", border: "1px solid #97aeb9", borderRadius: 0, padding: ".5rem" } },
});

export default function Catalogue({ pageContext: { categories, industries } }) {
    const classes = useStyles();
    const [mode, setMode] = useState("category");
    return (
        <Layout>
            <div className="wrap page">
                <div className={classes.header}>
                    <h1>Our products</h1>
                    <label>Group by
                        <select value={mode} onChange={event => setMode(event.target.value)}>
                            <option value="category">Category</option>
                            <option value="industry">Industry</option>
                        </select>
                    </label>
                </div>
                <div className="product-grid">
                    {(mode === "category" ? categories : industries).map(item =>
                        <ProductTile key={item.route} item={item} />)}
                </div>
            </div>
        </Layout>
    );
}

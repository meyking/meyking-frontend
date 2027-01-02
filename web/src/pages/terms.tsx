import React from "react";
import { Link } from "gatsby";
import { Layout } from "../layout";

export default function Terms() {
    return (
        <Layout>
            <article className="wrap page copy">
                <h1>Website and quotation terms</h1>
                <p>Use the catalogue to choose a packaging style and explain the details of your project. A quote request starts a conversation with Meyking Enterprise.</p>
                <h2>Samples and artwork</h2>
                <p>Photographs show packaging examples. Customer names, logos and printed designs belong to their respective owners. The examples illustrate construction, materials and printing. They are not offers to resell another customer’s branded goods.</p>
                <p>Please send only artwork you have permission to share. For unpublished designs, contact us to agree on a transfer method before sending a file.</p>
                <h2>Reviewing a quote</h2>
                <p>Check the item, dimensions, materials, colours, quantity, unit price, currency and delivery terms against your requirements. If a sample photo and a written specification differ, ask us to clarify the difference before ordering.</p>
                <p>Refer to the written quote and order documents for the prices, timing and terms that apply to your project.</p>
                <p><Link to="/contact-us/">Ask about a quotation</Link></p>
            </article>
        </Layout>
    );
}

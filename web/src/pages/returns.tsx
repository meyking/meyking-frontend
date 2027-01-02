import React from "react";
import { Link } from "gatsby";
import { Layout } from "../layout";

export default function Returns() {
    return (
        <Layout>
            <article className="wrap page copy">
                <h1>Returns and order concerns</h1>
                <p>For a question about a custom order, review the terms in your order documents and <Link to="/contact-us/">contact Meyking</Link> before shipping anything back. Include your order number and the affected product code.</p>
                <h2>Damage or missing cartons</h2>
                <p>Note the number of cartons received and any visible damage on the delivery receipt. Keep the affected goods and packaging, and take photos of the carton labels and damage.</p>
                <h2>Product or printing concerns</h2>
                <p>Describe the difference from the approved specification or artwork. Include the affected quantity and any batch or carton references. Keep a sample for review.</p>
                <h2>Return arrangements</h2>
                <p>Ask about eligibility, the return address and freight arrangements for your order. Please wait for instructions before sending goods to the Montréal office.</p>
                <p><a href="mailto:info@meyking.com">info@meyking.com</a> · <a href="tel:+15147318868">+1 514 731-8868</a></p>
            </article>
        </Layout>
    );
}

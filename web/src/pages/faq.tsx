import React from "react";
import { Link } from "gatsby";
import { Layout } from "../layout";

export default function Faq() {
    return (
        <Layout>
            <article className="wrap page copy">
                <h1>Frequently asked questions</h1>
                <h2>What do I need for a quote?</h2>
                <p>Choose a style in the <Link to="/products/">catalogue</Link> and select “Request a quote” on the product page. Its name and code will carry over. Add your quantity, dimensions, delivery destination, date and printing requirements.</p>
                <h2>What is the minimum order quantity?</h2>
                <p>Send your target quantity along with the size, material and artwork. Ask for the minimum for that specification. If you are comparing volumes, list each quantity you want priced.</p>
                <h2>Which dimensions should I send?</h2>
                <p>For a box, give the inside length, width and height in millimetres or inches. For a bag, give the width, gusset and height. For a cup or bowl, include the volume, rim diameter and lid requirements.</p>
                <h2>How long will production and delivery take?</h2>
                <p>Include the date you need the goods and the destination postal code. Ask for a production estimate and a separate <Link to="/shipping/">delivery estimate</Link> for your order.</p>
                <h2>Can I send artwork?</h2>
                <p>Attach one PDF, JPG or PNG up to 7 MB. For larger files or a confidential design, <Link to="/contact-us/">contact us</Link> about a transfer method first.</p>
                <h2>What if my shipment arrives damaged?</h2>
                <p>Keep the cartons, note the affected quantity and take photos. See <Link to="/returns/">returns and order concerns</Link> for the information to send.</p>
            </article>
        </Layout>
    );
}

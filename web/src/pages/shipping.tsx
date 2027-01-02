import React from "react";
import { Link } from "gatsby";
import { Layout } from "../layout";

export default function Shipping() {
    return (
        <Layout>
            <article className="wrap page copy">
                <h1>Shipping information</h1>
                <h2>Request a delivery estimate</h2>
                <p>Include the quantity, destination city, province or state, postal or ZIP code and required arrival date in your <Link to="/contact-us/">quote request</Link>. For several destinations, give a quantity and address for each location.</p>
                <h2>Receiving requirements</h2>
                <p>Tell us if there is a loading dock, if the carrier needs to make an appointment or if the delivery requires a liftgate. Include any restrictions on carton or pallet size.</p>
                <h2>Before confirming an order</h2>
                <p>Check whether freight, duties and taxes are included in the quote. Ask for the estimated production time and transit time separately. A shipping date is when the order leaves, while the arrival date is when you expect to receive it.</p>
                <p>If cartons arrive damaged or short, see <Link to="/returns/">returns and order concerns</Link>.</p>
            </article>
        </Layout>
    );
}

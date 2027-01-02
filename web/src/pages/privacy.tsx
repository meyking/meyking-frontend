import React from "react";
import { Layout } from "../layout";

export default function Privacy() {
    return (
        <Layout>
            <article className="wrap page copy">
                <h1>Privacy notice</h1>
                <p>Meyking Enterprise uses the information you provide through this site to answer questions and prepare and follow up on packaging quotes.</p>
                <h2>Information you send</h2>
                <p>The inquiry form asks for your name, email, subject and message so we can respond. You can also give us a company name, phone number, product specifications, delivery details and artwork. Please leave out personal or sensitive information that is unrelated to your request.</p>
                <h2>Hosting and files</h2>
                <p>Netlify hosts this website and processes and stores form submissions for Meyking. Uploaded files are accessible by direct link. Please keep personal data and confidential designs out of attachments and ask us about other transfer options.</p>
                <p>Our site also requests fonts from Google and catalogue images from Sanity. These services receive technical information such as your IP address when your browser requests a file. Service providers may process information outside Québec.</p>
                <h2>Website activity</h2>
                <p>Hosting logs record requests, including addresses visited, IP addresses and browser information. We count page views by section, visits from product pages to the quote form and successful form submissions. These counters do not use tracking cookies or send the contents of your inquiry. They respect Do Not Track and Global Privacy Control settings.</p>
                <h2>Contact us about privacy</h2>
                <p>To ask about retention, access or correct your information, withdraw consent where applicable or raise a privacy concern, write to <a href="mailto:info@meyking.com?subject=Privacy">info@meyking.com</a> with “Privacy” in the subject. Include enough detail to identify the inquiry.</p>
                <p>Meyking Enterprise, 5475 rue Paré, suite 228, Mont-Royal, Québec H4P 1P7, Canada.</p>
            </article>
        </Layout>
    );
}

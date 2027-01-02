import React, { useEffect, useState } from "react";
import { Link } from "gatsby";
import { makeStyles } from "@material-ui/styles";
import { Layout } from "../layout";
import Button from "../components/Button";
import { record } from "../metrics";

const useStyles = makeStyles({
    columns: { display: "grid", gap: "clamp(2rem, 5vw, 5rem)", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 2fr)",
        "@media (max-width: 760px)": { gridTemplateColumns: "minmax(0, 1fr)" } },
    aside: { "& address": { fontStyle: "normal" }, "& h2": { marginTop: "1.5rem", fontSize: "1.2rem" } },
    form: {
        minWidth: 0, borderTop: "2px solid #1c608a", paddingTop: "1.25rem",
        "& label": { display: "block", fontSize: ".95rem", fontWeight: 500, minWidth: 0, marginBottom: "1rem" },
        "& input, & textarea": { display: "block", marginTop: ".35rem", width: "100%", minWidth: 0,
            background: "#fff", border: "1px solid #839ca9", borderRadius: 0, color: "#172f40",
            padding: ".7rem", font: "400 1rem/1.5 Montserrat, Arial, sans-serif" },
        "& input[type=hidden]": { display: "none" },
        "& textarea": { resize: "vertical" },
        "& small": { display: "block", marginTop: ".45rem", fontWeight: 400 },
        "& fieldset": { margin: 0, padding: 0, border: 0, minWidth: 0 },
        "& legend": { padding: 0, fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem" },
    },
    pair: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", columnGap: "1.2rem",
        "@media (max-width: 580px)": { gridTemplateColumns: "minmax(0, 1fr)" } },
    message: { marginTop: "1rem", padding: "1rem", background: "#eef4f6" },
});

function ContactForm({ location }) {
    const classes = useStyles();
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
    const [fileError, setFileError] = useState("");
    const [product, setProduct] = useState("");
    const [subject, setSubject] = useState("");
    const search = location?.search || "";
    const previous = location?.state?.product;
    useEffect(() => {
        const name = (new URLSearchParams(search).get("product") || previous || "").slice(0, 160);
        setProduct(name);
        setSubject(name ? "Quote for " + name : "");
    }, [search, previous]);

    function artworkError(file?: File) {
        if (!file?.name) return "";
        if (!/\.(pdf|jpg|jpeg|png)$/i.test(file.name)) return "Choose a PDF, JPG or PNG file.";
        if (!file.size || file.size > 7000000) return "Choose a non-empty artwork file of 7 MB or less.";
        return "";
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (status === "sending") return;
        const form = event.currentTarget;
        const data = new FormData(form);
        const artwork = data.get("artwork") as File;
        const problem = artworkError(artwork);
        setFileError(problem);
        if (problem) return;
        setStatus("sending");
        try {
            // Let the browser set the multipart boundary for uploads.
            data.delete("artwork");
            const encoded = new URLSearchParams();
            data.forEach((value, key) => { if (typeof value === "string") encoded.append(key, value); });
            if (artwork?.name) data.append("artwork", artwork);
            const response = await fetch("/__forms.html", {
                method: "POST", body: artwork?.name ? data : encoded,
            });
            if (!response.ok) throw new Error("Submission failed");
            form.reset();
            setSubject("");
            setProduct("");
            setStatus("success");
            record("inquiry");
        } catch {
            setStatus("error");
        }
    }

    return (
        <form className={classes.form} name="contact-inquiry" method="POST" action="/__forms.html"
            encType="multipart/form-data" onSubmit={handleSubmit}>
            <input type="hidden" name="form-name" value="contact-inquiry" />
            <input type="hidden" name="subject" value="Meyking website inquiry" />
            <div hidden><label>Leave blank<input type="text" name="bot-field" tabIndex={-1} autoComplete="off" /></label></div>
            <p>Fields marked * are required. For general questions, leave the packaging details blank.</p>
            <fieldset disabled={status === "sending"}>
                <legend>Your details</legend>
                <div className={classes.pair}>
                    <label>First name *<input name="firstName" required autoComplete="given-name" maxLength={100} /></label>
                    <label>Last name *<input name="lastName" required autoComplete="family-name" maxLength={100} /></label>
                    <label>Email *<input type="email" name="email" required autoComplete="email" maxLength={254} /></label>
                    <label>Phone<input type="tel" name="phone" autoComplete="tel" maxLength={50} /></label>
                </div>
                <label>Company<input name="company" autoComplete="organization" maxLength={160} /></label>
            </fieldset>
            <fieldset disabled={status === "sending"}>
                <legend>Packaging details</legend>
                <label>Product or item code<input name="product" value={product} maxLength={160}
                    onChange={event => {
                        const value = event.target.value;
                        if (!subject || subject === "Quote for " + product) setSubject(value ? "Quote for " + value : "");
                        setProduct(value);
                    }} /></label>
                <div className={classes.pair}>
                    <label>Quantity in pieces<input name="quantity" maxLength={80} placeholder="5,000 or 10,000" /></label>
                    <label>Dimensions and units<input name="dimensions" maxLength={150} placeholder="L × W × H in mm or inches" /></label>
                    <label>Delivery city and postal code<input name="destination" maxLength={160} /></label>
                    <label>Requested arrival date<input type="date" name="arrivalDate" /></label>
                </div>
                <label>Artwork or drawing<input type="file" name="artwork"
                    accept=".pdf,.png,.jpg,.jpeg" aria-describedby="art-help"
                    onChange={e => setFileError(artworkError(e.target.files?.[0]))} />
                    <small id="art-help">One PDF, JPG or PNG up to 7 MB. For confidential artwork, contact us first to arrange a transfer.</small>
                </label>
                {fileError && <p role="alert">{fileError}</p>}
                <label>Subject *<input name="inquirySubject" required maxLength={200} value={subject}
                    onChange={e => setSubject(e.target.value)} /></label>
                <label>Message *<textarea name="message" rows={5} required maxLength={8000}
                    placeholder="What are you packing? Include any material, printing or finish requirements." /></label>
            </fieldset>
            <p>We use your details to respond to this inquiry. <Link to="/privacy/">Privacy notice</Link></p>
            <Button type="submit" disabled={status === "sending" || !!fileError}>
                {status === "sending" ? "Sending…" : "Send inquiry"}
            </Button>
            {status === "success" && <div role="status" className={classes.message}>Thank you. Your inquiry was submitted.</div>}
            {status === "error" && <div role="alert" className={classes.message}>
                We could not confirm submission. Your details are still here. Try again or email{" "}
                <a href="mailto:info@meyking.com">info@meyking.com</a>.
            </div>}
        </form>
    );
}

export default function ContactUs({ location }) {
    const classes = useStyles();
    return (
        <Layout>
            <div className="wrap page">
                <h1>Contact us for a quote</h1>
                <div className={classes.columns}>
                    <aside className={classes.aside}>
                        <p>Include a product name or item code, your quantities and the delivery destination. If you have a deadline, give us the date you need the packaging on site.</p>
                        <h2>Customer service</h2>
                        <p><a href="tel:+15147318868">+1 514 731-8868</a><br />
                            <a href="mailto:info@meyking.com">info@meyking.com</a><br />
                            Fax +1 514 731-8838</p>
                        <h2>Montréal office</h2>
                        <address>5475 rue Paré, suite 228<br />Mont-Royal, Québec H4P 1P7<br />Canada</address>
                        <p><a href="https://goo.gl/maps/BFiMvii8yGjmeE5n7">View on Google Maps</a></p>
                        <p>Montréal observes Eastern Time. You can submit an inquiry at any time. For a time-sensitive request, please call.</p>
                    </aside>
                    <ContactForm location={location} />
                </div>
            </div>
        </Layout>
    );
}

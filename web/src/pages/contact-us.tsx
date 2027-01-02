import React, { useState } from "react";
import { StaticImage } from "gatsby-plugin-image";
import Alert from "@material-ui/lab/Alert";
import { Layout } from "../layout";
import { makeStyles } from "@material-ui/styles";
import { TextField } from "@material-ui/core";

const useStyles = makeStyles({
    container: { minWidth: 0 },
    supporting: { marginTop: 28, "@media (max-width:780px)": { display: "none" } },
    bannerShopNow: {
        "&&": { color: "white", padding: "12px 26px", marginTop: 18 },
        "&:disabled": { opacity: 0.6 },
    },
    padded: { "&&": { marginBottom: 22 } },
    form: {
        marginTop: 26,
        "& fieldset": { borderRadius: 0 },
    },
    rowForm: {
        display: "flex", gap: 20,
        "& > *": { flex: 1, minWidth: 0 },
        "@media (max-width:560px)": { display: "grid", gap: 0 },
    },
});

function getSubjectValue(location) {
    try {
        const prodName = location.state.product;
        if (prodName === undefined) {
            return "";
        } else {
            return "Quote for " + prodName;
        }
    } catch (e) {
        return "";
    }
}
const ContactUs = ({location}) => {
    const classes = useStyles();
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
    const [errors, setErrors] = useState<Record<string, string>>({});
    const validate = (field: HTMLInputElement | HTMLTextAreaElement) => {
        if (!field.value.trim()) return "This field is required.";
        if (field.type === "email" && !field.validity.valid) return "Enter a valid email address.";
        if (field.name === "phone") {
            const number = field.value.trim().replace(/\s*(?:ext\.?|x|#)\s*\d+$/i, "");
            if (!/^\+?[\d\s().-]+$/.test(number) || number.replace(/\D/g, "").length < 7)
                return "Enter a phone number with at least 7 digits.";
        }
        return "";
    };
    const fieldProps = (name: string) => {
        const check = ({ target }: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            const message = validate(target);
            setErrors(previous => ({ ...previous, [name]: message }));
        };
        return {
            id: "quote-" + name, name, error: !!errors[name], helperText: errors[name],
            onBlur: check, onChange: errors[name] ? check : undefined,
        };
    };
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (status === "sending") return;
        const form = e.currentTarget;
        const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[required], textarea[required]"));
        const messages = Object.fromEntries(fields.map(field => [field.name, validate(field)]));
        setErrors(messages);
        const firstError = fields.find(field => messages[field.name]);
        if (firstError) {
            setStatus("idle");
            firstError.focus();
            return;
        }
        setStatus("sending");
        const body = new URLSearchParams();
        new FormData(form).forEach((value, key) => {
            if (typeof value === "string") body.append(key, value);
        });
        try {
            const resp = await fetch("/__forms.html", {
                method: "POST",
                body: body.toString(),
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
            });
            if (!resp.ok) throw new Error("Submission failed");
            setStatus("success");
            form.reset();
        } catch {
            // Preserve the inquiry so the visitor can retry or send it by email.
            setStatus("error");
        }
    };
    return (
        <div className={classes.container}>
            <h1>Request a quote</h1>
            <p>Include the size, order quantity, printing needs and delivery city if available.</p>
            <form name="contact-inquiry" method="POST" action="/__forms.html" className={classes.form} onSubmit={handleSubmit} noValidate>
                <input type="hidden" name="form-name" value="contact-inquiry" />
                <input type="hidden" name="subject" value="Meyking website inquiry" />
                <p hidden>
                    <label>Leave this field empty <input name="bot-field" type="text" tabIndex={-1} autoComplete="off" /></label>
                </p>
                <div className={classes.rowForm}>
                    <TextField
                        {...fieldProps("firstName")}
                        label="First name"
                        variant="outlined"
                        className={classes.padded}
                        fullWidth
                        required
                    />
                    <TextField
                        {...fieldProps("lastName")}
                        label="Last name"
                        required
                        variant="outlined"
                        className={classes.padded}
                        fullWidth
                    />
                </div>
                <div className={classes.rowForm}>
                    <TextField
                        required
                        {...fieldProps("email")}
                        label="Email address"
                        type="email"
                        variant="outlined"
                        className={classes.padded}
                        fullWidth
                    />
                </div>
                <div className={classes.rowForm}>
                    <TextField
                        {...fieldProps("company")}
                        required
                        label="Company"
                        variant="outlined"
                        className={classes.padded}
                    />
                    <TextField
                        {...fieldProps("phone")}
                        type="tel"
                        autoComplete="tel"
                        required
                        label="Phone"
                        variant="outlined"
                        className={classes.padded}
                    />
                </div>

                <div className={classes.rowForm}>
                    <TextField
                        required
                        {...fieldProps("inquirySubject")}
                        label="Subject"
                        variant="outlined"
                        className={classes.padded}
                        defaultValue={getSubjectValue(location)}
                        fullWidth
                    />
                </div>
                <TextField
                    {...fieldProps("message")}
                    label="Your message"
                    variant="outlined"
                    required
                    rows={6}
                    fullWidth
                    maxRows={15}
                    multiline={true}
                />
                <button className={classes.bannerShopNow + " quote"} type="submit" disabled={status === "sending"}>
                    {status === "sending" ? "Sending..." : "Send inquiry"}
                </button>
            </form>
            <br/>
            {status === "success" && (
                <Alert severity="success">
                    Thank you. Your inquiry has been submitted.
                </Alert>
            )}
            {status === "error" && (
                <Alert severity="error">
                    We could not confirm submission. Please try again or email{" "}
                    <a href="mailto:info@meyking.com">info@meyking.com</a>. Your entered details have been retained.
                </Alert>
            )}
        </div>
    );
};


export default function ContactUsPage({ location }) {
    const classes = useStyles();
    return (
        <Layout>
            <div className="split">
                <ContactUs location={location} />
                <section>
                    <h2>Customer service</h2>
                    <p>
                        Phone <a href="tel:+15147318868">514 731-8868</a><br />
                        Fax 514 731-8838<br />
                        <a className="action" href="mailto:info@meyking.com">info@meyking.com</a>
                    </p>
                    <h2>Head office</h2>
                    <p>5475, rue Paré, suite 228<br />Mont-Royal, Québec H4P 1P7, Canada</p>
                    <a className="action" href="https://goo.gl/maps/BFiMvii8yGjmeE5n7">Google Maps ↗</a>
                    <div className={classes.supporting}>
                        <StaticImage src="../images/hero-image.png" alt="Gift boxes with ribbon closures" />
                    </div>
                </section>
            </div>
        </Layout>
    );
}

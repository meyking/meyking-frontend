import React, { useState } from "react";
import Grid from "@material-ui/core/Grid";
import Alert from "@material-ui/lab/Alert"
import { Layout } from "../layout";
import SimpleSlider from "../components/Slideshow";
import { makeStyles } from "@material-ui/styles";
import { TextField, Typography } from "@material-ui/core";
const useStyles = makeStyles({
    container: {
        width: "95%",
        margin: "auto",
        marginBottom: "3rem",
    },

    bannerShopNow: {
        "&:hover": {
            background: "#4a5863",
            transitionDuration: "200ms",
        },
        background: "#4D5E6B",
        color: "white",
        fontFamily: "Poppins",
        fontSize: "1.2rem",
        border: "none",
        padding: "0.5em 3em",
        marginTop: "1.5rem",
        "& > a": {
            color: "white",
            textDecoration: "none",
        },
    },
    header: {
        fontSize: "2rem",
        marginBottom: "1rem",
    },
    padded: {
        marginBottom: "1.5rem",
    },
    form: {
        // width: "60vw",
        minWidth: "300px",
    },
    rowForm: {
        display: "flex",
        justifyContent: "space-between",
        "& > * ": {
            flexGrow: 1,
            marginRight: "2rem",
        },
        "& > *:last-child": {
            marginRight: "0rem",
        },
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
    const [invalid, setInvalid] = useState(false);
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (status === "sending") return;
        const form = e.currentTarget;
        if (!form.checkValidity()) {
            setInvalid(true);
            setStatus("idle");
            form.reportValidity();
            return;
        }
        setInvalid(false);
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
            <div className={classes.header}> Contact Us </div>
            <form name="contact-inquiry" method="POST" action="/__forms.html" className={classes.form} onSubmit={handleSubmit} noValidate>
                <input type="hidden" name="form-name" value="contact-inquiry" />
                <input type="hidden" name="subject" value="Meyking website inquiry" />
                <p hidden>
                    <label>Leave this field empty <input name="bot-field" type="text" tabIndex={-1} autoComplete="off" /></label>
                </p>
                <div className={classes.rowForm}>
                    <TextField
                        name="firstName"
                        label="First Name"
                        variant="outlined"
                        className={classes.padded}
                        fullWidth
                        required
                    />
                    <TextField
                        name="lastName"
                        label="Last Name"
                        required
                        variant="outlined"
                        className={classes.padded}
                        fullWidth
                    />
                </div>
                <div className={classes.rowForm}>
                    <TextField
                        required
                        name="email"
                        label="Email Address"
                        type="email"
                        variant="outlined"
                        className={classes.padded}
                        fullWidth
                    />
                </div>
                <div className={classes.rowForm}>
                    <TextField
                        name="company"
                        required
                        label="Company"
                        variant="outlined"
                        className={classes.padded}
                    />
                    <TextField
                        name="phone"
                        required
                        label="Phone"
                        variant="outlined"
                        className={classes.padded}
                    />
                </div>

                <div className={classes.rowForm}>
                    <TextField
                        required
                        name="inquirySubject"
                        label="Subject"
                        variant="outlined"
                        className={classes.padded}
                        defaultValue={getSubjectValue(location)}
                        fullWidth
                    />
                </div>
                <TextField
                    name="message"
                    label="Your Message"
                    variant="outlined"
                    required
                    rows={6}
                    fullWidth
                    maxRows={15}
                    multiline={true}
                />
                <button className={classes.bannerShopNow} type="submit" disabled={status === "sending"}>
                    {status === "sending" ? "SENDING..." : "SUBMIT"}
                </button>
            </form>
            <br/>
            {invalid && (
                <Alert severity="warning">
                    Please make sure to fill out all required fields. Make sure to provide a valid email as well.
                </Alert>
            )}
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

const useCustomerServiceStyles = makeStyles({
    header: {
        fontSize: "2em",
    },
    subHeader: {
        fontSize: "1.5em",
    },
    text: {
        fontSize: "1.2em",
    },
});
const CustomerServiceInfo = () => {
    const classes = useCustomerServiceStyles();
    return (
        <div
            style={{
                width: "95%",
                margin: "auto",
                lineHeight: "1.5",
                fontSize: "0.9rem",
            }}
        >
            <div className={classes.header}> Customer Service </div>
            <p className={classes.text}>
                Phone:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (514) 731-8868 <br />
                Fax:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(514)
                731-8838 <br />
                Email: info@meyking.com
            </p>
            <div className={classes.subHeader}>Head Office</div>
            <p className={classes.text}>
                5475, rue Paré, suite 228
                <br /> Mont-Royal, Québec, H4P 1P7, Canada
            </p>
            <p className={classes.text}>
                Click <a href="https://goo.gl/maps/BFiMvii8yGjmeE5n7">here</a>{" "}
                to find us on Google Maps
            </p>
        </div>
    );
};

const ContactUsPage = ({location}) => {
    //name
    //phone number
    //email <address>
    // company name (optional)
    // message
    const classes = useStyles();
    return (
        <Layout>
            <SimpleSlider hideAboutUs={true} />
            <br />
            <br />
            <Grid container style={{ maxWidth: "1600px", margin: "auto" }}>
                <Grid item sm={12} md={4}>
                    <CustomerServiceInfo />
                </Grid>
                <Grid item sm={12} md={8}>
                    <ContactUs location={location}/>
                </Grid>
            </Grid>
        </Layout>
    );
};
export default ContactUsPage;

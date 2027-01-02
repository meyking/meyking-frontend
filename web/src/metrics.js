// Count page views (including Gatsby transitions), quote starts and completed
// inquiries in Netlify Observability. Never include queries, form fields,
// browser identifiers, arbitrary 404 addresses or referring URLs.
const common = /^\/(?:products|contact-us|about-us|shipping|returns|terms|privacy|faq)\/$/;
const catalogue = /^\/(category|industry|products)\/[a-z0-9_-]+\/$/;
function record(event, path = "") {
    if (typeof window === "undefined" || navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;
    if (!["page", "quote", "inquiry"].includes(event)) return;
    const label = path === "/" ? "home" : common.test(path) ? path.split("/")[1]
        : catalogue.test(path) ? path.split("/")[1] + "-detail" : "other";
    const params = event === "page" ? "?section=" + label : "";
    window.fetch("/metrics/" + event + ".txt" + params, {
        credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", keepalive: true,
    }).catch(() => {});
}

module.exports = { record };

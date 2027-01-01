const origin = "https://www.meyking.com";

const pages = {
    "/": [
        "Custom Packaging Supplier in Canada | Meyking Enterprise",
        "Meyking supplies custom paper bags, gift boxes and takeout packaging from Montreal. Browse examples and request a quote for your next order.",
    ],
    "/products/": [
        "Custom Bags, Boxes and Food Packaging | Meyking",
        "Browse paper bags, reusable bags, boxes and food packaging. Find a style for your business and ask Meyking for a quote.",
    ],
    "/about-us/": [
        "About Meyking Enterprise | Custom Packaging in Montreal",
        "Meet Meyking Enterprise, a Montreal packaging supplier working with businesses on custom bags, boxes and branded packaging.",
    ],
    "/contact-us/": [
        "Request a Custom Packaging Quote | Meyking",
        "Contact our Montreal team for a packaging quote. Tell us what you need, the size, order quantity and where you want it delivered.",
    ],
};

function normalize(pathname) {
    const path = "/" + pathname.split(/[?#]/)[0].split("/").filter(Boolean).join("/");
    return path === "/" || path === "/home" ? "/" : path + "/";
}

function metadata(pathname, context = {}) {
    const path = normalize(pathname);
    const group = /^\/(category|industry)\//.test(path);
    const empty = group && !context.products?.length;
    let copy = pages[path];
    if (!copy && group && context.name) {
        const label = context.name.trim();
        const subject = path.startsWith("/industry/") ? label + " Packaging" : label;
        const examples = (context.products || []).slice(0, 3).map(p => p.product).join(", ");
        copy = [subject + " | Meyking", examples
            ? "Explore " + subject + " options including " + examples + ". Request a quote from Meyking."
            : "Contact Meyking about " + subject + "."];
    }
    if (!copy && path.startsWith("/products/") && context.product) {
        const name = context.product.trim();
        const details = (context._rawDescription || [])
            .map(block => (block.children || []).map(span => span.text || "").join(""))
            .join(" ").replace(/\s+/g, " ").trim();
        const summary = details.length > 155 ? details.slice(0, 152).replace(/\s+\S*$/, "") + "…" : details;
        copy = [name + " | Meyking", summary || "View " + name + " and request a custom packaging quote from Meyking."];
    }
    if (!copy) return null;
    const override = context.pageSeo || {};
    return {
        title: override.seoTitle?.trim() || copy[0],
        description: override.seoDescription?.trim() || copy[1],
        canonical: origin + path,
        empty,
    };
}

module.exports = { metadata, normalize, origin };

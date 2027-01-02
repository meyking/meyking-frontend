const origin = "https://www.meyking.com";

const pages = {
    "/privacy/": ["Privacy notice | Meyking Enterprise", "How Meyking handles quote requests, contact details, artwork and website activity, and how to ask a privacy question."],
    "/terms/": ["Website and quotation terms | Meyking Enterprise", "Read how to use Meyking packaging samples and review specifications, artwork and commercial details before placing an order."],
    "/shipping/": ["Shipping information | Meyking Enterprise", "What to include in a custom packaging freight request and how to check delivery dates, charges and receiving requirements."],
    "/returns/": ["Returns and order concerns | Meyking Enterprise", "How to report a damaged or incorrect custom packaging shipment and what order information to provide to Meyking."],
    "/faq/": ["Custom packaging questions | Meyking Enterprise", "How to request pricing, specify a packaging size, prepare artwork and ask about minimum quantities, production time and delivery."],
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

// The catalogue stores the item code before the name. Keep the code
// searchable while leading with the words a buyer would recognise.
function productParts(value) {
    const name = (value || "").trim().replace(/\s+/g, " ");
    const match = name.match(/^([A-Z]+-?\d+[A-Z]?) (.+)$/);
    return match ? { code: match[1], label: match[2] } : { code: "", label: name };
}

function productSummary(blocks, label, code) {
    const subject = label + (code ? " (" + code + ")" : "");
    const fallback = "View " + subject + " and request a quote from Meyking. Include your quantity, dimensions and delivery location.";
    let result = "";
    for (const block of blocks || []) {
        const raw = (block.children || []).map(span => span.text || "").join("");
        for (const line of raw.split(/\r?\n/)) {
            const text = line.replace(/\s+/g, " ").trim();
            if (/^(disclaimer|the products with customer|customization tips|please contact us)/i.test(text)) return result || fallback;
            // Keep specifications, legal claims and list fragments on the detail page.
            if (/^\s*[-•]|(?:\d\s*(?:mm\b|oz\b|ml\b|["']))|\b(?:largest|FDA|eco-friendly|environmentally friendly|100% recyclable)\b/i.test(text)) continue;
            if (!text || /^(overview|features?|available sizes|sizes?)[:.]?$/i.test(text)
                || text.endsWith(":") || text.toLowerCase() === label.toLowerCase()) continue;
            if (/^(?:size|dimensions|sizes)[: ]|^\d|^(?:available in|available with|includes|fits|with)\b/i.test(text) && !result) {
                result = subject + ".";
            }
            const sentence = text.replace(/[,;]+$/, "").replace(/^./, c => c.toUpperCase());
            const next = (result + " " + sentence + (/[.!?]$/.test(sentence) ? "" : ".")).trim();
            if (next.length > 155) {
                if (result.length >= 50) return result;
                const end = next.slice(0, 155).search(/[.!?](?=\s|$)/);
                return end >= 45 ? next.slice(0, end + 1) : fallback;
            }
            result = next;
            if (result.length >= 90) return result;
        }
    }
    return result.length >= 35 ? result : fallback;
}

function metadata(pathname, context = {}) {
    const path = normalize(pathname);
    const group = /^\/(category|industry)\//.test(path);
    const empty = group && !context.products?.length;
    let copy = pages[path];
    if (!copy && group && context.name) {
        const label = context.name.trim();
        const subject = path.startsWith("/industry/") && !/packaging$/i.test(label) ? label + " Packaging" : label;
        const examples = [...new Set((context.products || []).map(p => productParts(p.product).label)
            .filter(name => name && name.toLowerCase() !== label.toLowerCase()))].slice(0, 3);
        const description = "Browse " + subject + " options from Meyking. Request a quote with your quantities and dimensions.";
        const list = "Explore " + subject + " options including " + examples.join(", ") + ". Request a quote from Meyking.";
        copy = [subject + " | Meyking", examples.length && list.length <= 155 ? list : description];
    }
    if (!copy && path.startsWith("/products/") && context.product) {
        const { label, code } = productParts(context.product);
        copy = [[label, code, "Meyking"].filter(Boolean).join(" | "),
            productSummary(context._rawDescription, label, code)];
    }
    const missing = !copy;
    if (missing) copy = ["Page not found | Meyking Enterprise",
        "Find a packaging product, browse the Meyking catalogue or contact us about a custom packaging project."];
    const override = context.pageSeo || {};
    return {
        title: override.seoTitle?.trim() || copy[0],
        description: override.seoDescription?.trim() || copy[1],
        canonical: missing ? null : origin + path,
        missing,
        empty,
    };
}

module.exports = { metadata, normalize, origin, pages, productParts };

const React = require("react");
const { Helmet } = require("react-helmet");
const { metadata, origin } = require("./seo");

function structuredData(seo, context) {
    const company = {
        "@type": "Organization", "@id": origin + "/#organization",
        name: "Meyking Enterprise", url: origin + "/", logo: origin + "/meyking.png",
        telephone: "+1-514-731-8868", email: "info@meyking.com",
        address: { "@type": "PostalAddress", streetAddress: "5475 rue Paré, suite 228",
            addressLocality: "Mont-Royal", addressRegion: "QC", postalCode: "H4P 1P7", addressCountry: "CA" },
    };
    const page = {
        "@type": context.product ? "Product" : context.products || context.categories ? "CollectionPage" : "WebPage",
        url: seo.canonical, name: context.product || seo.title, description: seo.description,
    };
    if (context.product) {
        page.category = context.category;
        page.sku = context.code || undefined;
        if (context.photos?.length) page.image = context.photos.map(photo => photo.url);
    } else {
        page.publisher = { "@id": company["@id"] };
    }
    const graph = [company, page];
    if (context.product || context.products) {
        const links = [["Home", "/"], ["Products", "/products/"]];
        if (context.parent) links.push([context.parent.name, context.parent.route]);
        links.push([context.product || context.name, seo.canonical.slice(origin.length)]);
        graph.push({ "@type": "BreadcrumbList", itemListElement: links.map(([name, path], i) =>
            ({ "@type": "ListItem", position: i + 1, name, item: origin + path })) });
    }
    return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

module.exports = function wrapPageElement({ element, props }) {
    const context = props.pageContext || {};
    const seo = metadata(props.location.pathname, context);
    const image = context.imageUrl || origin + "/packaging.png";
    const alt = context.imageUrl ? context.alt || context.name : "Gold and black gift boxes with matching ribbon bows";
    const meta = [
        { name: "description", content: seo.description },
        { property: "og:site_name", content: "Meyking Enterprise" },
        { property: "og:type", content: context.product ? "product" : "website" },
        { property: "og:title", content: seo.title },
        { property: "og:description", content: seo.description },
        { property: "og:image", content: image },
        { property: "og:image:alt", content: alt },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: seo.title },
        { name: "twitter:description", content: seo.description },
        { name: "twitter:image", content: image },
        { name: "twitter:image:alt", content: alt },
    ];
    if (seo.canonical) meta.push({ property: "og:url", content: seo.canonical });
    if (seo.missing || seo.empty) meta.push({ name: "robots", content: "noindex,follow" });
    const head = React.createElement(Helmet, {
        htmlAttributes: { lang: "en-CA" },
        title: seo.title, meta,
        link: [
            { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
            ...(seo.canonical ? [{ rel: "canonical", href: seo.canonical }] : []),
        ],
        script: seo.missing || seo.empty ? [] : [
            { type: "application/ld+json", innerHTML: structuredData(seo, context) },
        ],
    });
    return React.createElement(React.Fragment, null, head, element);
};

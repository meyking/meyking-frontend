const React = require("react");
const { Helmet } = require("react-helmet");
const { metadata } = require("./seo");

module.exports = function wrapPageElement({ element, props }) {
    const seo = metadata(props.location.pathname, props.pageContext);
    if (!seo) return element;
    const head = React.createElement(Helmet, {
        htmlAttributes: { lang: "en-CA" },
        title: seo.title,
        meta: [
            { name: "description", content: seo.description },
            ...(seo.empty ? [{ name: "robots", content: "noindex,follow" }] : []),
        ],
        link: [{ rel: "canonical", href: seo.canonical }],
    });
    return React.createElement(React.Fragment, null, head, element);
};

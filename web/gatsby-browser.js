exports.wrapPageElement = require("./src/SeoPage");
const { record } = require("./src/metrics");
exports.onRouteUpdate = ({ location }) => {
    record("page", location.pathname);
    if (location.pathname === "/contact-us/" && new URLSearchParams(location.search).has("product")) {
        record("quote");
    }
};

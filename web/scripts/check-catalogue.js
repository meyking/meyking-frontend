// Run against a completed Gatsby build with: node scripts/check-catalogue.js
// Also run inside Netlify deploy previews, before a broken preview is released.
const fs = require("fs");
const path = require("path");
const assert = require("assert").strict;
const { origin, pages } = require("../src/seo");
const read = file => fs.readFileSync(path.resolve("public", file), "utf8");
const matches = (html, pattern) => [...html.matchAll(pattern)].map(match => match[1]);
const anchors = html => matches(html, /<a\b[^>]*\shref="([^"]+)"/g);
const fields = html => matches(html, /<(?:input|textarea)\b[^>]*\sname="([^"]+)"/g).sort();

function check() {
    const urls = matches(read("sitemap.xml"), /<loc>(.*?)<\/loc>/g);
    const routes = new Set(urls.map(url => new URL(url).pathname));
    assert.equal(routes.size, urls.length, "Duplicate sitemap entries");
    for (const route of Object.keys(pages)) assert(routes.has(route), "Missing " + route);
    const listed = new Set();
    const categoryLinks = new Set(anchors(read("products/index.html")));
    for (const route of routes) {
        assert(route.endsWith("/") && !/fuschia|^\/home\/|^\/404/.test(route), route);
        const html = read(route.slice(1) + "index.html");
        const head = html.split("</head>")[0];
        assert.equal(matches(html, /(<h1\b)/g).length, 1, "Heading count " + route);
        assert(/<title[^>]*>[^<]+<\/title>/.test(head), "Title " + route);
        for (const key of ["description", "og:title", "og:description", "og:image", "twitter:card"]) {
            assert(head.includes('"' + key + '"'), "Missing " + key + " on " + route);
        }
        assert(head.includes('href="' + origin + route + '"'), "Canonical " + route);
        const graphs = matches(head, /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g);
        assert(graphs.length && JSON.parse(graphs[0])["@graph"].length, "Schema " + route);
        const links = anchors(html);
        for (const href of links) {
            if (!href.startsWith("/") && !href.startsWith(origin + "/")) continue;
            const target = new URL(href, origin).pathname;
            assert(routes.has(target), route + " points to " + target);
            if (route.startsWith("/category/")) listed.add(target);
        }
        if (route.startsWith("/category/")) assert(categoryLinks.has(route), "Unlinked " + route);
        if (route.startsWith("/products/") && route !== "/products/") {
            assert(/\/contact-us\/\?product=.+/.test(html), "Missing quote context " + route);
            assert(/<dt>Measurements<\/dt><dd>[^<]+/.test(html) && html.includes("Minimum order")
                && html.includes("Lead time"), "Order details " + route);
            assert(!/the products with customer logo/i.test(html), "Old disclaimer " + route);
        }
    }
    const products = [...routes].filter(route => /^\/products\/.+\/$/.test(route));
    assert(products.length, "Empty catalogue");
    for (const route of products) assert(listed.has(route), "No category links to " + route);
    const home = anchors(read("index.html")).filter(href => /^\/products\/.+\/$/.test(href));
    assert.equal(home.length, new Set(home).size, "Duplicate featured item");
    assert.deepEqual(fields(read("contact-us/index.html")), fields(read("__forms.html")), "Form field mismatch");
    assert(read("404.html").includes("Page not found"), "404 recovery");
    assert(read("robots.txt").includes(origin + "/sitemap.xml"), "Robots");
    assert(fs.statSync("public/favicon.ico").size > 0, "Favicon");
    console.log("Validated " + routes.size + " sitemap pages and " + products.length + " product listings.");
}

module.exports = check;
if (require.main === module) check();

/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/node-apis/
 */
const graphqlQuery = `
    query MyQuery {
        allSanityProduct(sort : {order : ASC, fields : product}) {
            edges {
                node {
                    id
                    thumbnail {
                        asset {
                            url
                            gatsbyImageData(aspectRatio: 1, fit: CROP)
                        }
                    }
                    product
                    _rawDescription
                    images {
                        asset {
                            url
                            gatsbyImageData(aspectRatio: 1, fit: CROP)
                        }
                    }
                    slug {
                        current
                    }
                    Categories {
                        title
                    }
                    industries {
                        title
                    }
                }
            }
        }
        allSanityCategory(sort : {order : ASC, fields : title}){
            edges {
                node {
                    id
                    title
                    slug {
                        current
                    }
                    thumbnail { asset { url gatsbyImageData(aspectRatio: 1, fit: CROP) } }
                }
            }
        }
        allSanityIndustry(sort : {order : ASC, fields : title}) {
            edges {
                node {
                    title
                    slug { current }
                    thumbnail { asset { url gatsbyImageData(aspectRatio: 1, fit: CROP) } }
                }
            }
        }
    }
`;

const path = require("path");
const { normalize, origin, pages } = require("./src/seo");
const emptyGroups = new Set();

const { prepareProduct, relatedProducts, cardFor } = require("./src/catalogue");
const coverProducts = {
    "/category/e-commerce/": "CB-03",
    "/category/jewelry-box/": "PBX801",
    "/category/paper-box/": "PBX509",
    "/industry/jewelry-and-watches/": "PBX804",
    "/industry/hospitality-and-confectionary/": "PBX720",
};
const movedPages = [
    ["/home/", "/"],
    ["/products/gb-06-polyester-garment-bag-fuschia/", "/products/gb-06-polyester-garment-bag-fuchsia/"],
];

exports.createPages = async ({ graphql, actions, reporter }) => {
    for (const [fromPath, toPath] of movedPages) {
        actions.createRedirect({ fromPath, toPath, isPermanent: true, force: true, redirectInBrowser: true });
    }
    const overrides = await getPageSeo(reporter);
    const result = await graphql(graphqlQuery);
    if (result.errors) return reporter.panic("Cannot load the Sanity catalogue", result.errors);
    const { allSanityProduct, allSanityCategory, allSanityIndustry } = result.data;
    const products = allSanityProduct.edges.map(({ node }) => prepareProduct(node)).filter(Boolean);
    const slugs = new Set();
    emptyGroups.clear();
    function create(route, template, context) {
        const pageSeo = overrides.get(route);
        actions.createPage({
            path: route,
            component: path.resolve("src/templates/" + template + ".tsx"),
            context: pageSeo ? { ...context, pageSeo } : context,
        });
    }
    function groups(edges, type, field) {
        const tiles = [];
        for (const { node } of edges) {
            if (!node.slug?.current) continue;
            const route = "/" + type + "/" + node.slug.current + "/";
            const cards = products.filter(item => item[field].includes(node.title)).map(cardFor);
            const first = cards.find(card => card.image && card.code === coverProducts[route])
                || cards.find(card => card.image);
            const cover = node.thumbnail?.asset;
            const imageUrl = cover?.url || first?.imageUrl || null;
            const name = node.title.replace("Corrugate Box", "Corrugated boxes")
                .replace("Confectionary", "Confectionery").replace("Ecommerce", "E-commerce");
            if (!cards.length) emptyGroups.add(route);
            else tiles.push({ name, route, title: node.title, count: cards.length,
                image: cover?.gatsbyImageData || first?.image || null,
                alt: cover?.gatsbyImageData ? "Examples of " + name.toLowerCase() : first?.alt || name });
            create(route, "ContainerPage", { name, products: cards, imageUrl });
        }
        return tiles;
    }
    const categories = groups(allSanityCategory.edges, "category", "categories");
    const industries = groups(allSanityIndustry.edges, "industry", "industries");
    create("/products/", "Catalogue", { categories, industries });
    for (const item of products) {
        if (slugs.has(item.slug)) return reporter.panic("Duplicate product path " + item.slug);
        slugs.add(item.slug);
        const parent = categories.find(group => group.title === item.categories[0]);
        create("/products/" + item.slug + "/", "ProductPage", {
            ...item, parent: parent ? { name: parent.name, route: parent.route } : null,
            related: relatedProducts(item, products),
        });
    }
    reporter.info("Catalogue: " + products.length + " products across " + categories.length + " categories");
};

exports.onPostBuild = async ({ graphql }) => {
    const result = await graphql("{ allSitePage { nodes { path } } }");
    if (result.errors) throw new Error(JSON.stringify(result.errors));
    const paths = new Set(result.data.allSitePage.nodes.map(page => normalize(page.path)));
    const urls = [...paths].sort()
        .filter(route => Object.prototype.hasOwnProperty.call(pages, route)
            || /^\/(products|category|industry)\/[^/]+\/$/.test(route))
        .filter(route => !emptyGroups.has(route))
        .map(route => "  <url><loc>" + origin + encodeURI(decodeURI(route)).replace(/&/g, "&amp;") + "</loc></url>");
    const xml = ['<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls, "</urlset>", ""].join("\n");
    const fs = require("fs");
    // Keep old bookmarks working in a plain static export as well.
    for (const [from, to] of movedPages) {
        const directory = path.resolve("public", from.slice(1));
        fs.mkdirSync(directory, { recursive: true });
        fs.writeFileSync(path.join(directory, "index.html"), [
            '<!doctype html><html lang="en"><head><meta charset="utf-8">',
            '<title>Page moved | Meyking Enterprise</title>',
            '<link rel="canonical" href="' + origin + to + '">',
            '<script>location.replace(' + JSON.stringify(to) + ' + location.search + location.hash)</script>',
            '<meta http-equiv="refresh" content="0;url=' + to + '">',
            '</head><body><a href="' + to + '">Continue to the new page</a></body></html>',
        ].join(""));
    }
    fs.copyFileSync(path.resolve("src/images/hero-image.png"), path.resolve("public/packaging.png"));
    fs.copyFileSync(path.resolve("src/images/logo.png"), path.resolve("public/meyking.png"));
    fs.writeFileSync(path.resolve("public", "sitemap.xml"), xml);
    if (process.env.CONTEXT === "deploy-preview") require("./scripts/check-catalogue")();
};

// Read one published list per build. Studio v2 and the Gatsby GraphQL schema
// are deployed independently, so new fields need no GraphQL schema migration.
let seoByPath;
function readPageSeo() {
    const https = require("https");
    const query = '*[_type == "pageSeo" && defined(pagePath.current)] | order(_updatedAt asc){"path":pagePath.current,seoTitle,seoDescription}';
    const url = new URL("https://qa4hnhox.api.sanity.io/v2025-02-19/data/query/production");
    url.searchParams.set("perspective", "published");
    url.searchParams.set("query", query);
    return new Promise((resolve, reject) => {
        const req = https.get(url, res => {
            let body = "";
            res.setEncoding("utf8");
            res.on("data", chunk => { body += chunk; });
            res.on("error", reject);
            res.on("end", () => {
                try {
                    if (res.statusCode !== 200) throw new Error("Sanity HTTP " + res.statusCode);
                    const entries = JSON.parse(body).result;
                    resolve(new Map(entries.map(entry => [normalize(entry.path), entry])));
                } catch (error) {
                    reject(error);
                }
            });
        });
        req.setTimeout(10000, () => req.destroy(new Error("Sanity SEO request timed out")));
        req.on("error", reject);
    });
}

function getPageSeo(reporter) {
    if (!seoByPath) {
        seoByPath = readPageSeo().catch(error => {
            reporter.warn("Using automatic metadata. Could not load Page SEO: " + error.message);
            return new Map();
        });
    }
    return seoByPath;
}

exports.onCreatePage = async ({ page, actions, reporter }) => {
    if (page.context?.pageSeo) return;
    const pageSeo = (await getPageSeo(reporter)).get(normalize(page.path));
    if (!pageSeo) return;
    actions.deletePage(page);
    actions.createPage({ ...page, context: { ...page.context, pageSeo } });
};

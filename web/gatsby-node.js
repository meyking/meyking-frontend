/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/node-apis/
 */
graphqlQuery = `
    query MyQuery {
        allSanityProduct(sort : {order : ASC, fields : product}) {
            edges {
                node {
                    id
                    thumbnail {
                        asset {
                            gatsbyImageData(aspectRatio: 1, fit: CROP)
                        }
                    }
                    product
                    _rawDescription
                    images {
                        asset {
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
                }
            }
        }
        allSanityIndustry(sort : {order : ASC, fields : title}) {
                    edges {
                        node {
                            id
                            title
                            slug {
                                current
                            }
                        }
                    }
                }
    }
`;

const path = require("path");
const { normalize, origin } = require("./src/seo");
const emptyGroups = new Set();
// A product with no thumbnail in Sanity uses its first gallery image instead.
// A product with no images at all is treated as unpublished: it gets no
// product page and is left off the category and industry pages.
const publishedProducts = (data) =>
    data.data.allSanityProduct.edges
        .map(({ node }) => {
            const thumbnail = node.thumbnail?.asset
                ? node.thumbnail
                : (node.images || []).find((image) => image?.asset);
            return { node: { ...node, thumbnail } };
        })
        .filter(({ node }) => node.thumbnail);
async function createProductsPage({ data, actions, reporter }) {
    const { createPage } = actions;
    if (data.errors) {
        reporter.panic("Error loading sanity products!", reporter.errors);
    }
    const nodes = publishedProducts(data);
    const productTemplate = path.resolve(`src/templates/ProductPage.tsx`);
    nodes.forEach(({ node }) => {
        if (node.slug === null){
            console.log(node)

        }
    });
    nodes.forEach(({ node }) => {
        console.log(node);
        const slug = node.slug.current;
        console.log(`creating slug for ${slug}`);
        createPage({
            path: `/products/${slug}`,
            component: productTemplate,
            context: {
                ...node,
                slug: slug,
            },
        });
    });
}

const createTagPages = (tagNodes, productNodes, name, tagKey, createPage) => {
    const tagTemplate = path.resolve(`src/templates/ContainerPage.tsx`);
    const tagMap = {};
    const addProduct = (tag, info) => {
        if (tag in tagMap) {
            tagMap[tag].push(info);
        } else {
            tagMap[tag] = [info];
        }
    };
    console.log("creating tagPages with ", name);
    productNodes.map(({ node }) => {
        const { product } = node;
        const image = node.thumbnail.asset.gatsbyImageData;
        console.log(node);
        const tags = node[tagKey].map((tag) => tag.title);
        const slug = node.slug.current;
        const info = { product, image, slug };
        for (const tag of tags) {
            addProduct(tag, info);
        }
        return info;
    });

    tagNodes.forEach(({ node }) => {
        console.log(node);
        const slug = node.slug.current;
        const { title } = node;
        if (!tagMap[title]?.length) emptyGroups.add(normalize("/" + name + "/" + slug));
        console.log(`creating slug for ${name}/${slug}`);
        createPage({
            path: `/${name}/${slug}`,
            component: tagTemplate,
            context: {
                name: title,
                products: tagMap[title],
            },
        });
    });
};
async function createAllTagsPages({ data, actions, reporter }) {
    const { createPage } = actions;
    if (data.errors) {
        reporter.panic("Error loading Sanity categories!", reporter.errors);
    }
    const productNodes = publishedProducts(data);
    createTagPages(
        data.data.allSanityCategory.edges,
        productNodes,
        "category",
        "Categories",
        createPage
    );
    createTagPages(
        data.data.allSanityIndustry.edges,
        productNodes,
        "industry",
        "industries",
        createPage
    );
}
// You can delete this file if you're not using it
exports.createPages = async ({ graphql, actions, reporter }) => {
    const overrides = await getPageSeo(reporter);
    const createPage = page => {
        const pageSeo = overrides.get(normalize(page.path));
        actions.createPage(pageSeo ? { ...page, context: { ...page.context, pageSeo } } : page);
    };
    const data = await graphql(graphqlQuery);
    await createProductsPage({ data, actions: { createPage }, reporter });
    await createAllTagsPages({ data, actions: { createPage }, reporter });
};

exports.onPostBuild = async ({ graphql }) => {
    const result = await graphql("{ allSitePage { nodes { path } } }");
    if (result.errors) throw new Error(JSON.stringify(result.errors));
    const paths = new Set(result.data.allSitePage.nodes.map(page => normalize(page.path)));
    const urls = [...paths].sort()
        .filter(route => ["/", "/about-us/", "/contact-us/", "/products/"].includes(route)
            || /^\/(products|category|industry)\/[^/]+\/$/.test(route))
        .filter(route => !emptyGroups.has(route))
        .map(route => "  <url><loc>" + origin + encodeURI(decodeURI(route)).replace(/&/g, "&amp;") + "</loc></url>");
    const xml = ['<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls, "</urlset>", ""].join("\n");
    require("fs").writeFileSync(path.resolve("public", "sitemap.xml"), xml);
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

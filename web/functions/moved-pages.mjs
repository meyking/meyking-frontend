// The Netlify preview did not apply Gatsby’s generated redirect rules.
// Only the two old bookmarks need an HTTP response before the static page loads.
export default async function movedPage(request) {
    const { pathname, search } = new URL(request.url);
    const to = pathname.startsWith("/products/")
        ? "/products/gb-06-polyester-garment-bag-fuchsia/" : "/";
    return new Response(null, { status: 301, headers: { Location: to + search } });
}

export const config = {
    path: [
        "/home", "/home/",
        "/products/gb-06-polyester-garment-bag-fuschia",
        "/products/gb-06-polyester-garment-bag-fuschia/",
    ],
    method: ["GET", "HEAD"],
};

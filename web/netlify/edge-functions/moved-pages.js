// Gatsby's client redirects do not handle a direct visit to an old URL.
export default function redirect(request) {
    const url = new URL(request.url);
    url.pathname = url.pathname.startsWith("/products/")
        ? "/products/gb-06-polyester-garment-bag-fuchsia/" : "/";
    return Response.redirect(url, 301);
}

export const config = {
    path: [
        "/home", "/home/",
        "/products/gb-06-polyester-garment-bag-fuschia",
        "/products/gb-06-polyester-garment-bag-fuschia/",
    ],
    method: ["GET", "HEAD"],
    onError: "bypass",
};

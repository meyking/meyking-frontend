const { productParts } = require("./seo");

// Only these reviewed records may appear as text. New products awaiting
// photography stay hidden. Never borrow a different item's photograph.
const textListings = new Set([
    "corrugate-box-mailer",
    "e801-sealing-tape",
    "e802-bubble-mailer-pouch",
    "garment-bag-_polyester",
    "mkt01-market-tray",
    "pb-01-paper-bag",
    "pb-05-paper-bag",
    "pbx101-magnetic-box",
    "pbx303-magnetic-box",
    "pbx308-parfum-box",
    "pbx506-paper-gift-box",
    "pbx715-chocolate-tower-box",
    "ph101-cotton-tote-bag",
    "ph102-cotton-bag",
    "ph103-cotton-bag",
    "ph104-cotton-bag",
    "ph801-jewelry-pouch",
    "wbx-02-wooden-watch-box",
    "wbx-03-lacquered-wood-necklace-box",
    "wbx-03-wooden-watch-box",
    "wbx-05-lacquered-wooden-jewelry-box",
]);

const fuchsia = "gb-06-polyester-garment-bag-fuchsia";
const correctSlug = slug => slug === "gb-06-polyester-garment-bag-fuschia" ? fuchsia : slug;
const block = text => ({
    _type: "block", style: "normal", markDefs: [],
    children: [{ _type: "span", text, marks: [] }],
});
const textOf = entry => (entry.children || []).map(span => span.text || "").join("").trim();

// Keep each shared material specification, but lead with the actual use
// and fitting information for that item. Do not invent sizes or weights.
const introductions = {
    "RTO-15A": "For a stackable cup bowl, start with the serving volume. Include the rim diameter and the space available for a stack at your counter.",
    "RTO-15B": "For a french fry carton, specify the portion weight and the opening width you need for filling and serving.",
    "RTO-18A": "The top handle lets customers carry this takeout box. Give the height of the packed meal so the handle can close above it.",
    "RTO-18B": "This handle-free takeout box fits inside a carry bag. Include the bag’s inside width and depth when choosing the footprint.",
    "RTO-19": "The flaps close over the top of the meal. Measure the tallest part of the serving, including any sauce cup, to allow room for the closure.",
    "RTO-20": "A window shows the contents while the takeout box stays closed. Tell us which part of the meal should be visible and where the logo should go.",
    "RTO-21": "The flat top gives you space for a printed design or order label. Include the label dimensions and the height of the packed meal.",
    "RTO-22": "The window displays the sandwich filling. Specify the cut, thickness and number of halves so the opening lines up with the sandwich.",
    "RTO-23": "The window lets customers see the salad before opening the box. Include the serving volume and the space needed for a dressing cup.",
    "RTO-24": "This salad box has a solid lid. Tell us the serving volume and whether the dressing will be packed inside the box.",
    "RTO-25": "The clear lid displays the sushi. Include the number of pieces per row and the height of the tallest piece when requesting a tray.",
    "RTO-26": "A side holder keeps the drink beside the food. Specify the cup diameter and the width you need for the food compartment.",
    "RTO-27": "The drink sits in the centre of this pop-up box. Include the cup diameter and the sizes of the portions arranged around it.",
    "RTO-28": "An open food tray gives direct access to the serving. Specify the base dimensions, side height and portion weight.",
    TBX210: "For this square tin, compare the footprint of your product with the sample size below. Allow room for any inner wrapping and the lid.",
};
const bagCopy = {
    "RSN-08": "For this reusable nonwoven bag, measure the widest item you plan to carry. Include the packed weight and preferred handle length in your request.",
    "RSN-11": "For a printed nonwoven bag, specify the finished width, height and gusset. Indicate which sides to print and the size of the artwork.",
    "RSW-01": "This reusable bag is made of woven polypropylene. Tell us the size and weight of the contents and whether the handles should fit over a shoulder.",
};

function description(code, blocks, quoteLink) {
    const result = [];
    if (introductions[code]) result.push(block(introductions[code]));
    for (const entry of blocks || []) {
        if (entry._type !== "block") { result.push(entry); continue; }
        const text = textOf(entry);
        if (!text || /^(disclaimer\s*:?$|the products with customer logo)/i.test(text)) continue;
        if (code !== "PBX503" && /card slot|how many cards the slot|slot needs to hold one card/i.test(text)) continue;
        if (code === "RTO-24" && /acetate window/i.test(text)) continue;
        if (["RTO-26", "RTO-27"].includes(code) && /^Choose a pop-up box/i.test(text)) continue;
        if (code === "PBX703" && /3-tier drawer box/i.test(text)) {
            result.push(block("Drawer box with a rigid lid."));
            continue;
        }
        if (code === "PBX804" && /pendant/i.test(text)) continue;
        if (code === "RTO-05" && text.includes("5.5' Dia")) {
            result.push(block("Paper buckets, 140 mm (5.5 inches) in diameter."));
            continue;
        }
        const markDefs = (entry.markDefs || []).map(mark =>
            /^(?:https?:\/\/(?:www\.)?meyking\.com)?\/contact-us\/?$/.test(mark.href)
                ? { ...mark, href: quoteLink } : mark);
        result.push({ ...entry, markDefs, style: entry.style === "h6" ? "normal" : entry.style });
    }
    if (!result.length && bagCopy[code]) result.push(block(bagCopy[code]));
    return result;
}

function categoryFor(product, categories) {
    if (categories.includes("Jewelry Box")) return "Jewelry box";
    if (/^CB-0[6-8]/.test(product)) return "Corrugated display";
    if (/^CB-05/.test(product)) return "Beverage carrier";
    if (categories.includes("Corrugate Box")) return "Corrugated box";
    if (/^E801/.test(product)) return "Packaging tape";
    if (/^E802/.test(product)) return "Padded mailer";
    if (/macaron box/i.test(product)) return "Macaron box";
    if (/chocolate (tower )?box/i.test(product)) return "Chocolate box";
    if (/chocolate tin/i.test(product)) return "Chocolate tin";
    if (/\bwine\b|icewine/i.test(product) && /box/i.test(product)) return "Wine box";
    if (/cognac box/i.test(product)) return "Cognac box";
    if (/tea box/i.test(product)) return "Tea box";
    if (/cosmetic box/i.test(product)) return "Cosmetic box";
    if (/parfum box|perfume box/i.test(product)) return "Perfume box";
    if (/cotton (tote )?bag/i.test(product)) return "Cotton bag";
    if (/^PBX50[5-9]|^PBX510/.test(product)) return "Gift box";
    if (/^PBX70[1-7]/.test(product)) return /Candy/.test(product) ? "Candy box" : "Gift box";
    if (/magnetic box/i.test(product)) return "Magnetic box";
    if (/tube box/i.test(product)) return "Paper tube";
    if (/suitcase box/i.test(product)) return "Suitcase box";
    if (/gift card holder/i.test(product)) return "Gift card holder";
    if (/flower box/i.test(product)) return "Flower box";
    return categories[0] || "Custom packaging";
}

// Describe which measurements matter without treating sample sizes as limits.
function sizingFor({ code, label, category }) {
    if (/^(Wine|Cognac|Perfume) box$/.test(category)) return "Send the bottle height including the cap, its widest dimensions and the number of bottles per box.";
    if (/^(Chocolate|Macaron|Candy)/.test(category)) return "Give the size of one piece, the number per layer and how many layers you want.";
    if (/Jewelry box|Watch Box|Necklace Box|Ring Box|Jewelry Box/.test(category + " " + label)) return "Measure the piece as it will sit in the box. Include the space needed for a cushion or insert.";
    if (/^GB-/.test(code)) return "Give the hanger width, garment length and thickness of the garments on the hanger.";
    if (/^TP-|^RTO-30$/.test(code)) return "Give the flat sheet width and length, and the paper weight in gsm if known.";
    if (code === "E801") return "Specify the tape width, length per roll and core diameter.";
    if (code === "E802") return "Measure the usable inside width and length, excluding the sealing flap. Include the packed thickness.";
    if (/^CB-0[6-8]/.test(code)) return "Give the floor or counter space available, the height limit and the size and weight of each item.";
    if (code === "CB-05") return "Give the number of drinks, the widest diameter of each container and the filled weight.";
    if (/^P70[14]$/.test(code)) return "Specify the fill volume, flat width, height and gusset depth. Include the spout size if applicable.";
    if (/Bag|Pouch/i.test(label) || /Bag/.test(category)) return "Give the finished width and height, gusset depth if any and the size of any handles.";
    if (/Cup|Bowl|Bucket/.test(label)) return "Give the fill volume, height and rim dimensions. Include the lid size if you have one.";
    if (code === "WBX-12" || /^MKT/.test(code)) return "Give the tray base length, width and side height. Include the size and packed weight of the contents.";
    if (/^RTO-/.test(code)) return "Give the packed length, width and height, including space for toppings, lids or wrapping.";
    if (/Tube|Round/.test(label)) return "Give the inside diameter and usable height with the lid in place.";
    if (code === "WBX-10") return "Specify the paddle length and width and the stem and base diameters of the glasses.";
    if (code === "PBX503") return "Give the card width, length and thickness, and how many cards the holder needs to fit.";
    return "Give the inside length, width and height in mm or inches. Allow room for the product, insert and wrapping.";
}

// Describe visible construction, avoiding sales claims and ordering tips.
const imageDescriptions = {
    "CB-01": "Medium corrugated mailer with a white paper wrap and printed interior",
    "CB-03": "Brown kraft corrugated mailer with a tuck top and ear flaps",
    "CB-04": "Small white paper-wrapped corrugated box with interior printing",
    PBX201: "Cylindrical paperboard tube",
    PBX202: "Cylindrical paperboard tea box",
    PBX503: "Flat gift card box with a magnetic closure and printed lid",
    PBX505: "Rigid gift box with an acetate window and ribbon closure",
    PBX509: "Hinged paper box with rose gold foil and a ribbon bow",
    PBX702: "Teardrop-shaped rigid gift box wrapped in white art paper",
    PBX703: "Gift box with drawers and a rigid lid",
    PBX801: "Hinged ring box with an embossed faux leather finish",
    PBX804: "Small hinged jewelry box wrapped in navy linen",
    "RSN-04": "Small nonwoven gift bag",
    "RSN-05": "Laminated market bag with a webbing handle and gift tag",
    "RSN-06": "Insulated nonwoven bag with a zipper and reinforced handles",
    "RSN-07": "Nonwoven grocery bag with a webbing handle and gift tag",
    "RSW-02": "Woven shopping bag with a reinforced top and webbing handle",
};

function describeImage(code, label, blocks) {
    const first = blocks.length ? textOf(blocks[0]).split(/[.!?](?:\s|$)/)[0] : "";
    const sentence = /^(?:A |An |These |This |Black edging |Narrow )/.test(first)
        && first.length <= 110 && !/\b(?:tell|include|specify|need|measure|choose|ask)\b/i.test(first);
    const feature = blocks.map(textOf).find(text =>
        text.length <= 88 && /^(?:Custom (?:rigid|tray|drawer|collapsible|floral|heart)|Rigid (?:book|setup box with)|Round paper bowl|Drawstring |Laminated |Ring box with|Tube box with|Rectangular |Custom-printed paper bags)/i.test(text)
        && text.toLowerCase() !== label.toLowerCase());
    const caption = imageDescriptions[code] || (sentence && first)
        || (feature ? label + ", " + feature.replace(/^Custom /, "") : label);
    return [caption, code].filter(Boolean).join(" · ");
}

function prepareProduct(node) {
    const slug = correctSlug(node.slug?.current);
    if (!slug || !node.product?.trim()) return null;
    const product = node.product.trim().replace(/fuschia/ig, "Fuchsia");
    const { code, label } = productParts(product);
    const quoteLink = "/contact-us/?product=" + encodeURIComponent(product);
    const blocks = description(code, node._rawDescription, quoteLink);
    const photos = [node.thumbnail, ...(node.images || [])]
        .filter(image => image?.asset?.gatsbyImageData)
        .map(image => image.asset)
        .filter((asset, index, list) => list.findIndex(other => other.url === asset.url) === index);
    if (!photos.length && !(textListings.has(slug) && blocks.length)) return null;
    const categories = (node.Categories || []).filter(Boolean).map(tag => tag.title);
    if (!categories.length && /^PH10[12]$/.test(code)) categories.push("Reusable Bags");
    const industries = (node.industries || []).filter(Boolean).map(tag => tag.title);
    const category = categoryFor(product, categories);
    if (category === "Jewelry box") categories.sort((a, b) => Number(b === "Jewelry Box") - Number(a === "Jewelry Box"));
    const alt = describeImage(code, label, blocks);
    const card = { product, code, label, slug, alt, image: photos[0]?.gatsbyImageData || null,
        imageUrl: photos[0]?.url || null };
    return { ...card, category, categories, industries, photos, quoteLink, _rawDescription: blocks,
        sizing: sizingFor({ code, label, category }) };
}

function cardFor({ product, label, code, slug, alt, image, imageUrl }) {
    return { product, label, code, slug, alt, image, imageUrl };
}

function relatedProducts(product, products) {
    const score = other =>
        (product.category === other.category ? 8 : 0)
        + (other.categories.some(value => product.categories.includes(value)) ? 4 : 0)
        + (other.industries.some(value => product.industries.includes(value)) ? 2 : 0)
        + (other.image ? 1 : 0);
    return products.filter(other => other.slug !== product.slug && score(other) >= 2)
        .sort((a, b) => score(b) - score(a)).slice(0, 3).map(cardFor);
}

module.exports = { prepareProduct, relatedProducts, correctSlug, cardFor };

export default {
  name: "pageSeo",
  title: "Page SEO",
  type: "document",
  fields: [
    {
      name: "pagePath",
      title: "Page path",
      type: "slug",
      description: "Enter the path only, including the final slash. Use / for the homepage or /products/ for the catalogue. Use one entry per page.",
      validation: Rule => Rule.required().custom(value => {
        const path = value && value.current;
        return (path && path !== "/home/" && /^\/(?:[^/?#\s]+\/)*$/.test(path))
          || "Use a path starting and ending with /, without the domain or query. Use / for Home.";
      }),
    },
    {
      name: "seoTitle",
      title: "Search title",
      type: "string",
      description: "Enter the complete title including the brand. Leave blank for the automatic title.",
    },
    {
      name: "seoDescription",
      title: "Search description",
      type: "text",
      rows: 3,
      description: "Leave blank for the automatic description. Published edits appear after the next website build.",
    },
  ],
  preview: { select: { title: "pagePath.current", subtitle: "seoTitle" } },
};

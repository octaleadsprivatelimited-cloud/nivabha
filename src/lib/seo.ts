export const siteUrl = "https://nivabha.vercel.app";

export const seo = (
  title: string,
  description: string,
  path: string,
  image = "/images/theater.jpg",
) => {
  const url = `${siteUrl}${path}`;
  const imageUrl = `${siteUrl}${image}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "NIVABHA" },
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: "NIVABHA home theater and interior design" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
    ],
    links: [{ rel: "canonical", href: url }],
  };
};

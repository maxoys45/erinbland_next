import { createClient } from "@sanity/client";

import { Content, NavItems } from "@/@types/sanity";

export const client = createClient({
  dataset: "production",
  projectId: process.env.NEXT_SANITY_PROJECT_ID,
  apiVersion: "2023-01-01",
  useCdn: true, // while developing, set to true for prod.
});

// Optional helper to fetch a single page
export async function getPageBySlug(slug: string): Promise<Content | null> {
  const query = `
    *[_type == "page" && slug.current == $slug][0] {
      title,
      description,
      images[]{
        "src": image.asset->url,
        caption
      },
      contentBlock{
        "src": image.asset->url,
        caption
      },
      links[]{
        url,
        text
      }
    }
  `;

  return client.fetch(query, { slug });
}

export async function getNav(): Promise<NavItems> {
  const query = `*[_type == "navigation"][0].items`;

  return client.fetch(query);
}

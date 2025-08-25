import type { Metadata } from "next";

import { getPageBySlug } from "@/lib/sanity";

import type { Content } from "@/@types/sanity";

import PageContent from "@/_components/PageContent";

import Spinner from "@/_components/Spinner";

type PageProps = {
  params: { slug: string };
};

export const revalidate = 60;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const page: Content | null = await getPageBySlug(params.slug);

  return {
    title: page?.title ?? "Page Not Found",
    // description: page?.description ?? 'Default description',
  };
}

export default async function Page({ params }: PageProps) {
  const page: Content | null = await getPageBySlug(params.slug);

  console.log("page", page);

  if (!page) {
    return <Spinner />;
  }

  const { title, description, images, contentBlock, links } = page;

  return (
    <PageContent
      title={title}
      description={description}
      images={images}
      contentBlock={contentBlock}
      links={links}
    />
  );
}

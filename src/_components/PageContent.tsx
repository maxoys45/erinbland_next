"use client";

import clsx from "clsx";

import { useUIStore } from "@/store/uiStore";

import type { Content } from "@/@types/sanity";

import Header from "./Header";
import Images from "./Images";
import ImageText from "./ImageText";
import Links from "./Links";
const PageContent = ({
  title,
  description,
  images,
  contentBlock,
  links,
}: Content) => {
  const { isLoading } = useUIStore();

  return (
    <article
      className={clsx(
        "mb-10 flex grow flex-col items-center",
        isLoading ? "opacity-0" : "opacity-100 transition-opacity duration-400"
      )}
    >
      {(title || description) && (
        <Header title={title} description={description} />
      )}

      {images?.length && <Images images={images} />}

      {/* {contentBlock && <ImageText contentBlock={contentBlock} />} */}

      {/* {links?.length && <Links links={links} />} */}
    </article>
  );
};

export default PageContent;

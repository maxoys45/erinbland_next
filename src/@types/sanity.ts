export type Image = {
  src: string;
  caption: string;
};

export type Link = {
  url: string;
  text: string;
};

export type Content = {
  title: string;
  description?: string;
  images?: Image[];
  contentBlock?: Image;
  links?: Link[];
};

export type NavItems = string[] | null;

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: string;
  compareAtPrice?: string | null;
  stock: number;
  images: string[];
  isBestSeller: boolean;
  category: { id: string; name: string; slug: string };
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string | null;
};

export type Ad = {
  id: string;
  title: string;
  imageUrl: string;
  linkUrl?: string | null;
};

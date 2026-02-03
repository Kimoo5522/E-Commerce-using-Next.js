export interface ProductCategory {
  id: number;
  name: string;
  image: string;
  creationAt: string;
  updatedAt: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
  creationAt: string;
  updatedAt: string;
  category: ProductCategory;
}

export async function getProducts(limit = 15): Promise<Product[]> {
  const res = await fetch(
    `https://api.escuelajs.co/api/v1/products?limit=${limit}`,
    {
      next: { revalidate: 3600 }, // Cache for 1 hour, use 0 for no cache during dev
    },
  );
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  return await res.json();
}

export async function getProductById(id: number): Promise<Product> {
  const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }
  return await res.json();
}

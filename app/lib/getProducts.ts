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
  const maxRetries = 3;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(
        `https://api.escuelajs.co/api/v1/products?limit=${limit}`,
        {
          next: { revalidate: 0 }, // Use 0 for no cache during dev
        },
      );

      if (res.ok) {
        return await res.json();
      }

      // For errors, retry after a short delay
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      }
    } catch (error) {
      // Network error - retry after delay
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      }
    }
  }

  throw new Error("Failed to fetch products");
}

export async function getProductById(id: number): Promise<Product | null> {
  const maxRetries = 3;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(
        `https://api.escuelajs.co/api/v1/products/${id}`,
        {
          next: { revalidate: 0 },
        },
      );

      if (res.ok) {
        return await res.json();
      }

      // If 404, product truly doesn't exist
      if (res.status === 404) {
        return null;
      }

      // For other errors, retry after a short delay
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      }
    } catch (error) {
      // Network error - retry after delay
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      }
    }
  }

  return null;
}

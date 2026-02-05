export interface ProductCategory {
  id: number;
  name: string;
  image: string;
  creationAt: string;
  updatedAt: string;
}

export async function getCategories(limit = 10): Promise<ProductCategory[]> {
  const res = await fetch(
    `https://api.escuelajs.co/api/v1/categories?limit=${limit}`,
    {
      next: { revalidate: 3600 }, // Cache for 1 hour
    },
  );
  if (!res.ok) {
    throw new Error("Failed to fetch categories");
  }

  const categories = await res.json();

  // Filter out test/placeholder categories
  return categories.filter((cat: ProductCategory) => {
    const name = cat.name?.toLowerCase() || "";
    // Exclude categories with "category_" prefix (like category_A, category_B) or generic "string"
    return !name.startsWith("category_") && name !== "string";
  });
}

export async function getCategoryById(id: number): Promise<ProductCategory> {
  const res = await fetch(`https://api.escuelajs.co/api/v1/categories/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch category");
  }
  return await res.json();
}

export async function getProductsByCategory(
  categoryId: number,
  limit = 15,
): Promise<
  {
    id: number;
    title: string;
    price: number;
    description: string;
    images: string[];
    creationAt: string;
    updatedAt: string;
    category: ProductCategory;
  }[]
> {
  const res = await fetch(
    `https://api.escuelajs.co/api/v1/products?categoryId=${categoryId}&limit=${limit}`,
    {
      next: { revalidate: 3600 },
    },
  );
  if (!res.ok) {
    throw new Error("Failed to fetch products by category");
  }
  return await res.json();
}

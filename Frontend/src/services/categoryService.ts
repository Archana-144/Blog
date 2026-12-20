const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? "/api" : "http://localhost:5252/api");

export interface Category {
  categoryGuid: string;
  categoryName: string;
}

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(
    `${API_BASE_URL}/Categories`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return await response.json();
}
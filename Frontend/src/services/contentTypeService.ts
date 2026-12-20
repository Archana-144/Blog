const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? "/api" : "http://localhost:5252/api");

export interface ContentType {
  contentTypeGuid: string;
  contentTypeName: string;
}

export async function getContentTypes(): Promise<ContentType[]> {
  const response = await fetch(
    `${API_BASE_URL}/ContentTypes`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch content types");
  }

  return await response.json();
}
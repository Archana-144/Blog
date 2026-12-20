const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? "/api" : "http://localhost:5252/api");

export interface AdminUser {
  userGuid: string;
  name: string;
  email: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface AdminPost {
  postGuid: string;
  title: string;
  subtitle?: string | null;
  authorName: string;
  categoryName: string;
  contentTypeName: string;
  content: string;
  imageUrl?: string | null;
  isActive: boolean;
  isDeleted: boolean;
  status?: string | null;
}

export interface MasterCategory {
  categoryGuid: string;
  categoryName: string;
}

export interface MasterContentType {
  contentTypeGuid: string;
  contentTypeName: string;
}


// USERS (ADMIN)


export async function getAllUsers(): Promise<AdminUser[]> {
  const response = await fetch(`${API_BASE_URL}/Admin/users`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return await response.json();
}

export async function deactivateUser(userGuid: string): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/Admin/users/${userGuid}/deactivate`,
    {
      method: "PUT",
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.detail ||errorData?.message || "Failed to deactivate user");
  }
}

export async function reactivateUser(userGuid: string): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/Admin/users/${userGuid}/reactivate`,
    {
      method: "PUT",
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.detail ||errorData?.message || "Failed to reactivate user");
  }
}

// ========================================
// POSTS (ADMIN)
// ========================================

export async function getAllPosts(): Promise<AdminPost[]> {
  const response = await fetch(`${API_BASE_URL}/Admin/posts`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  return await response.json();
}

export async function removePost(postGuid: string): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/Admin/posts/${postGuid}/remove`,
    {
      method: "PUT",
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.detail ||errorData?.message || "Failed to remove post");
  }
}

export async function restorePost(postGuid: string): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/Admin/posts/${postGuid}/restore`,
    {
      method: "PUT",
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.detail ||errorData?.message || "Failed to restore post");
  }
}


// CATEGORIES MASTER DATA


export async function getAllCategories(): Promise<MasterCategory[]> {
  const response = await fetch(`${API_BASE_URL}/Categories`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return await response.json();
}

export async function createCategory(categoryName: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/Categories`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ categoryName }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error( errorData?.detail ||errorData?.message || "Failed to create category");
  }
}


// CONTENT TYPES MASTER DATA


export async function getAllContentTypes(): Promise<MasterContentType[]> {
  const response = await fetch(`${API_BASE_URL}/ContentTypes`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch content types");
  }

  return await response.json();
}

export async function createContentType(contentTypeName: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/ContentTypes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ contentTypeName }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.detail ||errorData?.message || "Failed to create content type");
  }
}

import type { Post } from "../types/Post";
import type { Comment } from "../types/Comment";
import { getLoggedInUser } from "./authService";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? "/api" : "http://localhost:5252/api");

export function getPostImageUrl(imageUrl: string): string {
  if (import.meta.env.DEV && imageUrl.startsWith("https://res.cloudinary.com/")) {
    return imageUrl.replace("https://res.cloudinary.com/", "/media/");
  }

  return imageUrl;
}



// GET RANDOM FEED


export async function getRandomFeed(
  categoryGuid?: string,
  contentTypeGuid?: string,
  sortBy?: string
): Promise<Post[]> {

  const params = new URLSearchParams();

  const user = getLoggedInUser();

  if (user) {
    params.append("userGuid", user.userGuid);
  }

  if (categoryGuid) {
    params.append(
      "categoryGuid",
      categoryGuid
    );
  }

  if (contentTypeGuid) {
    params.append(
      "contentTypeGuid",
      contentTypeGuid
    );
  }

  if (sortBy) {
    params.append(
      "sortBy",
      sortBy
    );
  }

  const queryString = params.toString();

  const url = queryString
    ? `${API_BASE_URL}/Posts/random-feed?${queryString}`
    : `${API_BASE_URL}/Posts/random-feed`;

  const response = await fetch(
    url,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch posts"
    );
  }

  return await response.json();
}

export async function getFollowingFeed(
  userGuid: string,
  categoryGuid?: string,
  contentTypeGuid?: string,
  sortBy?: string,
  keyword?: string
): Promise<Post[]> {
  const params = new URLSearchParams({ userGuid });

  if (categoryGuid) params.append("categoryGuid", categoryGuid);
  if (contentTypeGuid) params.append("contentTypeGuid", contentTypeGuid);
  if (sortBy) params.append("sortBy", sortBy);
  if (keyword) params.append("keyword", keyword);

  const response = await fetch(
    `${API_BASE_URL}/Posts/following-feed?${params.toString()}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch following feed");
  }

  return await response.json();
}



// GET POST BY GUID


export async function getPostByGuid(
  postGuid: string,
  userGuid?: string
): Promise<Post> {

  let url =
    `${API_BASE_URL}/Posts/${postGuid}`;

  if (userGuid) {
    url += `?userGuid=${userGuid}`;
  }

  const response = await fetch(
    url,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch post"
    );
  }

  return await response.json();
}



// SEARCH POSTS


export async function searchPosts(
  keyword: string,
  userGuid?: string
): Promise<Post[]> {

  const params = new URLSearchParams({ keyword });
  if (userGuid) params.append("userGuid", userGuid);

  const response = await fetch(
    `${API_BASE_URL}/Posts/search?${params.toString()}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to search posts"
    );
  }

  return await response.json();
}



// LIKE POST


export async function likePost(
  postGuid: string,
  userGuid: string
): Promise<void> {

  const response = await fetch(
    `${API_BASE_URL}/User/like/${postGuid}?userGuid=${userGuid}`,
    {
      method: "POST",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to like post"
    );
  }
}



// UNLIKE POST


export async function unlikePost(
  postGuid: string,
  userGuid: string
): Promise<void> {

  const response = await fetch(
    `${API_BASE_URL}/User/like/${postGuid}?userGuid=${userGuid}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to unlike post"
    );
  }
}



// CREATE POST


export interface CreatePostData {
  authorGuid: string;
  title: string;
  subtitle: string;
  categoryGuid: string;
  contentTypeGuid: string;
  content: string;
  visibility: string;
  status: string;
  image?: File | null;
}

export async function createPost(
  postData: CreatePostData
): Promise<void> {

  const formData = new FormData();

  formData.append(
    "AuthorGuid",
    postData.authorGuid
  );

  formData.append(
    "Title",
    postData.title
  );

  formData.append(
    "Subtitle",
    postData.subtitle
  );

  formData.append(
    "CategoryGuid",
    postData.categoryGuid
  );

  formData.append(
    "ContentTypeGuid",
    postData.contentTypeGuid
  );

  formData.append(
    "Content",
    postData.content
  );

  formData.append(
    "Visibility",
    postData.visibility
  );

  formData.append(
    "Status",
    postData.status
  );

  if (postData.image) {
    formData.append(
      "image",
      postData.image
    );
  }

  const response = await fetch(
    `${API_BASE_URL}/Posts/CreatePost`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to create post"
    );
  }
}



// GET COMMENTS


export async function getComments(
  postGuid: string
): Promise<Comment[]> {

  const response = await fetch(
    `${API_BASE_URL}/Posts/${postGuid}/comments`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch comments"
    );
  }

  return await response.json();
}


// ADD COMMENT


export async function addComment(
  postGuid: string,
  userGuid: string,
  commentText: string
): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/User/comments/${postGuid}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userGuid,
        commentText,
      }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(errorData?.detail ||
      errorData?.message || "Unable to post your comment."
    );
  }
}

export async function deleteComment(
  commentGuid: string,
  userGuid: string
): Promise<void> {
  const params = new URLSearchParams({ userGuid });
  const response = await fetch(
    `${API_BASE_URL}/User/comments/${commentGuid}?${params.toString()}`,
    { method: "DELETE" }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.detail ||errorData?.message || "Failed to delete comment");
  }
}

export async function bookmarkPost(
  postGuid: string,
  userGuid: string
): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/User/bookmark/${postGuid}?userGuid=${userGuid}`,
    {
      method: "POST",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to bookmark post");
  }
}

export async function unbookmarkPost(
  postGuid: string,
  userGuid: string
): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/User/bookmark/${postGuid}?userGuid=${userGuid}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to remove bookmark");
  }
}


// GET USER BOOKMARKS


export async function getUserBookmarks(
  userGuid: string
): Promise<Post[]> {
  const response = await fetch(
    `${API_BASE_URL}/User/bookmarks?userGuid=${userGuid}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch bookmarks");
  }

  return await response.json();
}

// EDIT POST


export interface EditPostData {
  authorGuid: string;
  title: string;
  subtitle?: string | null;
  categoryGuid: string;
  contentTypeGuid: string;
  content: string;
  imageUrl?: string | null;
  image?: File | null;
}

export async function editPost(
  postGuid: string,
  postData: EditPostData
): Promise<void> {
  const formData = new FormData();
  formData.append("AuthorGuid", postData.authorGuid);
  formData.append("Title", postData.title);
  if (postData.subtitle) {
    formData.append("Subtitle", postData.subtitle);
  }
  formData.append("CategoryGuid", postData.categoryGuid);
  formData.append("ContentTypeGuid", postData.contentTypeGuid);
  formData.append("Content", postData.content);
  if (postData.imageUrl) {
    formData.append("ImageUrl", postData.imageUrl);
  }
  if (postData.image) {
    formData.append("image", postData.image);
  }

  const response = await fetch(`${API_BASE_URL}/Posts/${postGuid}`, {
    method: "PUT",
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.detail ||errorData?.message || "Failed to update post");
  }
}

// UPDATE POST STATE


export async function updatePostState(
  postGuid: string,
  authorGuid: string,
  visibility: string,
  status: string
): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/Posts/${postGuid}/state`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      authorGuid,
      visibility,
      status,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.detail ||errorData?.message || "Failed to update post status");
  }
}


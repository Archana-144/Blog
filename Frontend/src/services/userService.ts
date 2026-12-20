import type { Post } from "../types/Post";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? "/api" : "http://localhost:5252/api");

export interface ProfileFollowUser {
  userGuid: string;
  name: string;
  isFollowing: boolean;
}

export interface UserProfile {
  userGuid: string;
  name: string;
  email: string;
  followersCount: number;
  followingCount: number;
  publicPosts: Post[];
  drafts: Post[];
  privatePosts: Post[];
  bookmarkedPosts: Post[];
  followers: ProfileFollowUser[];
  following: ProfileFollowUser[];
}

// ========================================
// GET USER PROFILE
// ========================================

export async function getUserProfile(
  profileUserGuid: string,
  viewerUserGuid?: string
): Promise<UserProfile> {
  const viewer = viewerUserGuid || profileUserGuid;
  const url = `${API_BASE_URL}/User/${profileUserGuid}/profile?viewerUserGuid=${viewer}`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch user profile");
  }

  return await response.json();
}

// ========================================
// FOLLOW USER
// ========================================

export async function followUser(
  followerUserGuid: string,
  followingUserGuid: string
): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/User/follow`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      followerUserGuid,
      followingUserGuid,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.detail ||errorData?.message || "Failed to follow user");
  }
}

// ========================================
// UNFOLLOW USER
// ========================================

export async function unfollowUser(
  followerUserGuid: string,
  followingUserGuid: string
): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/User/follow`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      followerUserGuid,
      followingUserGuid,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.detail ||errorData?.message || "Failed to unfollow user");
  }
}

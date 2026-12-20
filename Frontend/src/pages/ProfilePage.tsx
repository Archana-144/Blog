import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

import type { Post } from "../types/Post";
import { getLoggedInUser } from "../services/authService";
import {
  followUser,
  getUserProfile,
  unfollowUser,
  type ProfileFollowUser,
  type UserProfile,
} from "../services/userService";
import PostCard from "../components/PostCard";
import LoginRequiredModal from "../components/LoginRequiredModal";


import {
  Page,
  ProfileHeader,
  ProfileIdentity,
  ProfileInfo,
  AvatarPlaceholder,
  ProfileName,
  ProfileEmail,
  FollowButton,
  StatsBar,
  StatItem,
  StatButton,
  StatNumber,
  StatLabel,
  TabsNav,
  TabButton,
  CountBadge,
  PostGrid,
  EmptyState,
  EmptyTitle,
  EmptySubtitle,
  ActionLink,
  Message,
  ErrorMessage,
  BackButton,
  FollowModalOverlay,
  FollowModal,
  FollowModalHeader,
  FollowModalTitle,
  CloseModalButton,
  FollowList,
  FollowRow,
  FollowIdentityLink,
  FollowAvatar,
  FollowPersonName,
  YouBadge,
  RelationButton,
  EmptyFollowList,
} from "./ProfilePage.styles";


// COMPONENT


type TabType = "published" | "drafts" | "private" | "saved";

function ProfilePage() {
  const navigate = useNavigate();
  const { userGuid: requestedUserGuid } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const user = getLoggedInUser();
  const profileUserGuid = requestedUserGuid || user?.userGuid;
  const isOwnProfile = Boolean(user && profileUserGuid === user.userGuid);

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [openFollowList, setOpenFollowList] = useState<"followers" | "following" | null>(null);

  const requestedTab = searchParams.get("tab") as TabType | null;
  const activeTab: TabType = isOwnProfile && requestedTab &&
    ["published", "drafts", "private", "saved"].includes(requestedTab)
    ? requestedTab
    : "published";

  function handleTabChange(tab: TabType) {
    setSearchParams(tab === "published" ? {} : { tab });
  }

  const isFollowing = Boolean(
    user && profile?.followers.some((follower) => follower.userGuid === user.userGuid)
  );

  async function handleFollowToggle() {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    if (!profileUserGuid || !profile) return;

    try {
      if (isFollowing) {
        await unfollowUser(user.userGuid, profileUserGuid);
        setProfile((currentProfile) => currentProfile ? {
          ...currentProfile,
          followersCount: Math.max(0, currentProfile.followersCount - 1),
          followers: currentProfile.followers.filter((follower) => follower.userGuid !== user.userGuid),
        } : currentProfile);
      } else {
        await followUser(user.userGuid, profileUserGuid);
        setProfile((currentProfile) => currentProfile ? {
          ...currentProfile,
          followersCount: currentProfile.followersCount + 1,
          followers: [...currentProfile.followers, {
            userGuid: user.userGuid,
            name: user.name,
            isFollowing: true,
          }],
        } : currentProfile);
      }
    } catch (followError) {
      console.error("Failed to update follow status", followError);
    }
  }

  async function handleListedFollowToggle(person: ProfileFollowUser) {
    if (!user) {
      setOpenFollowList(null);
      setShowLoginModal(true);
      return;
    }

    try {
      if (person.isFollowing) 
        {
        await unfollowUser(user.userGuid, person.userGuid);
      } 
      else
         {
        await followUser(user.userGuid, person.userGuid);
      }

      const nextIsFollowing = !person.isFollowing;
      setProfile((currentProfile) => currentProfile ? {
        ...currentProfile,
        followingCount: isOwnProfile
          ? Math.max(0, currentProfile.followingCount + (nextIsFollowing ? 1 : -1))
          : currentProfile.followingCount,
        followers: currentProfile.followers.map((entry) =>
          entry.userGuid === person.userGuid ? { ...entry, isFollowing: nextIsFollowing } : entry
        ),
        following: currentProfile.following.map((entry) =>
          entry.userGuid === person.userGuid ? { ...entry, isFollowing: nextIsFollowing } : entry
        ),
      } : currentProfile);
    } catch (followError) {
      console.error("Failed to update follow status", followError);
    }
  }

  // Load User Profile
  useEffect(() => {
    const targetUserGuid = profileUserGuid;
    if (!targetUserGuid) return;

    if (user?.isAdmin && !requestedUserGuid) {
      navigate("/admin");
      return;
    }

    async function fetchProfile(targetUserGuid: string) {
      try {
        setLoading(true);
        setError("");
        const data = await getUserProfile(targetUserGuid, user?.userGuid);
        setProfile(data);
      } catch (err: unknown) {
        console.error("Failed to load user profile", err);
        setError("Failed to load profile details. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchProfile(targetUserGuid);
  }, [profileUserGuid, requestedUserGuid, user?.userGuid, user?.isAdmin, navigate]);

  function handleBookmarkToggle(postGuid: string, isBookmarked: boolean) {
    if (!isBookmarked && profile) {
      setProfile((prev) =>
        prev
          ? {
              ...prev,
              bookmarkedPosts: prev.bookmarkedPosts.filter(
                (p) => p.postGuid !== postGuid
              ),
            }
          : prev
      );
    }
  }

  function handleModalClose() {
    navigate("/login");
  }

  function handleBack() {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate("/");
  }

  if (!user && !requestedUserGuid) {
    return (
      <Page>
        <BackButton type="button" onClick={handleBack}>← Back</BackButton>
        {showLoginModal && <LoginRequiredModal onClose={handleModalClose} />}
        <EmptyState>
          <EmptyTitle>Authentication Required</EmptyTitle>
          <EmptySubtitle>
            Please log in to view your profile, posts, drafts, and saved articles.
          </EmptySubtitle>
          <ActionLink to="/login">Go to Login</ActionLink>
        </EmptyState>
      </Page>
    );
  }

  const publishedCount = profile?.publicPosts.length ?? 0;
  const draftsCount = profile?.drafts.length ?? 0;
  const privateCount = profile?.privatePosts.length ?? 0;
  const savedCount = profile?.bookmarkedPosts.length ?? 0;
  const selectedTab: TabType = isOwnProfile ? activeTab : "published";

  // Select posts array for the active tab
  let currentPosts: Post[] = [];
  if (profile) {
    switch (selectedTab) {
      case "published":
        currentPosts = profile.publicPosts;
        break;
      case "drafts":
        currentPosts = profile.drafts;
        break;
      case "private":
        currentPosts = profile.privatePosts;
        break;
      case "saved":
        currentPosts = profile.bookmarkedPosts;
        break;
    }
  }

  return (
    <Page>
      <BackButton type="button" onClick={handleBack}>← Back</BackButton>
      {/*  PROFILE HEADER  */}
      <ProfileHeader>
        <ProfileIdentity>
          <AvatarPlaceholder>
            {profile?.name ? profile.name.charAt(0) : user?.name ? user.name.charAt(0) : "U"}
          </AvatarPlaceholder>
          <ProfileInfo>
            <ProfileName>{profile?.name || user?.name || "User"}</ProfileName>
            {isOwnProfile && (
              <ProfileEmail>{profile?.email || user?.email}</ProfileEmail>
            )}
          </ProfileInfo>
          {!isOwnProfile && profile && (
            <FollowButton type="button" $following={isFollowing} onClick={handleFollowToggle}>
              <span aria-hidden="true">{isFollowing ? "✓" : "+"}</span>
              {isFollowing ? "Following" : "Follow"}
            </FollowButton>
          )}
        </ProfileIdentity>

        <StatsBar>
          <StatItem>
            <StatNumber>{publishedCount}</StatNumber>
            <StatLabel>Published</StatLabel>
          </StatItem>
          <StatButton
            type="button"
            aria-haspopup="dialog"
            aria-label={`View ${profile?.followersCount ?? 0} followers`}
            disabled={!profile}
            onClick={() => setOpenFollowList("followers")}
          >
            <StatNumber>{profile?.followersCount ?? 0}</StatNumber>
            <StatLabel>Followers</StatLabel>
          </StatButton>
          <StatButton
            type="button"
            aria-haspopup="dialog"
            aria-label={`View ${profile?.followingCount ?? 0} following`}
            disabled={!profile}
            onClick={() => setOpenFollowList("following")}
          >
            <StatNumber>{profile?.followingCount ?? 0}</StatNumber>
            <StatLabel>Following</StatLabel>
          </StatButton>
        </StatsBar>
      </ProfileHeader>

      {/* TABS NAVIGATION  */}
      {isOwnProfile && <TabsNav>
        <TabButton
          $active={selectedTab === "published"}
          onClick={() => handleTabChange("published")}
        >
          <span>📝 Published</span>
          <CountBadge $active={selectedTab === "published"}>
            {publishedCount}
          </CountBadge>
        </TabButton>

        <TabButton
          $active={selectedTab === "drafts"}
          onClick={() => handleTabChange("drafts")}
        >
          <span>📄 Drafts</span>
          <CountBadge $active={selectedTab === "drafts"}>
            {draftsCount}
          </CountBadge>
        </TabButton>

        <TabButton
          $active={selectedTab === "private"}
          onClick={() => handleTabChange("private")}
        >
          <span>🔒 Private</span>
          <CountBadge $active={selectedTab === "private"}>
            {privateCount}
          </CountBadge>
        </TabButton>

        <TabButton
          $active={selectedTab === "saved"}
          onClick={() => handleTabChange("saved")}
        >
          <span>🔖 Saved Posts</span>
          <CountBadge $active={selectedTab === "saved"}>
            {savedCount}
          </CountBadge>
        </TabButton>
      </TabsNav>}

      {/*  TAB CONTENT  */}
      {loading && <Message>Loading profile data...</Message>}

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {showLoginModal && <LoginRequiredModal onClose={handleModalClose} />}

      {openFollowList && profile && (
        <FollowModalOverlay onClick={() => setOpenFollowList(null)}>
          <FollowModal
            role="dialog"
            aria-modal="true"
            aria-labelledby="follow-list-title"
            onClick={(event) => event.stopPropagation()}
          >
            <FollowModalHeader>
              <FollowModalTitle id="follow-list-title">
                {openFollowList === "followers" ? "Followers" : "Following"}
              </FollowModalTitle>
              <CloseModalButton
                type="button"
                aria-label="Close list"
                onClick={() => setOpenFollowList(null)}
              >
                ×
              </CloseModalButton>
            </FollowModalHeader>
            {(profile[openFollowList] ?? []).length === 0 ? (
              <EmptyFollowList>
                {openFollowList === "followers" ? "No followers yet." : "Not following anyone yet."}
              </EmptyFollowList>
            ) : (
              <FollowList>
                {profile[openFollowList].map((person) => {
                  const isCurrentUser = person.userGuid === user?.userGuid;
                  const personIsFollowing = Boolean(user && person.isFollowing);

                  return (
                    <FollowRow key={person.userGuid}>
                      <FollowIdentityLink
                        to={isCurrentUser ? "/profile" : `/profile/${person.userGuid}`}
                        onClick={() => setOpenFollowList(null)}
                      >
                        <FollowAvatar aria-hidden="true">
                          {person.name.charAt(0) || "U"}
                        </FollowAvatar>
                        <FollowPersonName>{person.name}</FollowPersonName>
                        {isCurrentUser && <YouBadge>You</YouBadge>}
                      </FollowIdentityLink>
                      {!isCurrentUser && (
                        <RelationButton
                          type="button"
                          $following={personIsFollowing}
                          onClick={() => handleListedFollowToggle(person)}
                        >
                          {personIsFollowing ? "Following" : "Follow"}
                        </RelationButton>
                      )}
                    </FollowRow>
                  );
                })}
              </FollowList>
            )}
          </FollowModal>
        </FollowModalOverlay>
      )}

      {!loading && !error && currentPosts.length === 0 && (
        <EmptyState>
          {!isOwnProfile && (
            <>
              <EmptyTitle>No public posts yet</EmptyTitle>
              <EmptySubtitle>This author has not published any public posts yet.</EmptySubtitle>
            </>
          )}

          {isOwnProfile && selectedTab === "published" && (
            <>
              <EmptyTitle>No published posts yet</EmptyTitle>
              <EmptySubtitle>
                You haven't published any articles yet. Share your stories, tutorials, or ideas with the world!
              </EmptySubtitle>
              <ActionLink to="/create-blog">Create Your First Blog</ActionLink>
            </>
          )}

          {isOwnProfile && selectedTab === "drafts" && (
            <>
              <EmptyTitle>No drafts found</EmptyTitle>
              <EmptySubtitle>
                You have no active drafts. Any blogs you save to continue working on later will appear here.
              </EmptySubtitle>
              <ActionLink to="/create-blog">Write a Draft</ActionLink>
            </>
          )}

          {isOwnProfile && selectedTab === "private" && (
            <>
              <EmptyTitle>No private posts</EmptyTitle>
              <EmptySubtitle>
                Private posts are only visible to you. When creating or editing a blog, set visibility to "Private" to store personal articles.
              </EmptySubtitle>
              <ActionLink to="/create-blog">Create Private Blog</ActionLink>
            </>
          )}

          {isOwnProfile && selectedTab === "saved" && (
            <>
              <EmptyTitle>No saved posts yet</EmptyTitle>
              <EmptySubtitle>
                Click the bookmark icon on any post in the feed or article detail view to save it to your reading list.
              </EmptySubtitle>
              <ActionLink to="/">Explore Feed</ActionLink>
            </>
          )}
        </EmptyState>
      )}

      {!loading && !error && currentPosts.length > 0 && (
        <PostGrid>
          {currentPosts.map((post) => (
            <PostCard
              key={post.postGuid}
              post={post}
              onBookmarkToggle={handleBookmarkToggle}
            />
          ))}
        </PostGrid>

      )}
    </Page>
  );
}

export default ProfilePage;

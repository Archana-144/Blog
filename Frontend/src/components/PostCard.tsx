import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import type { Post } from "../types/Post";
import { getLoggedInUser } from "../services/authService";
import {
  likePost,
  unlikePost,
  bookmarkPost,
  unbookmarkPost,
  getPostImageUrl,
} from "../services/postService";
import { followUser, unfollowUser } from "../services/userService";
import { Bookmark, BookmarkCheck } from "lucide-react";
import LoginRequiredModal from "./LoginRequiredModal";

interface PostCardProps {
  post: Post;
  onBookmarkToggle?: (postGuid: string, isBookmarked: boolean) => void;
}

import {
  Card,
  PostMain,
  AuthorSection,
  AuthorDetails,
  AuthorLink,
  AuthorIcon,
  Author,
  DateText,
  FollowButton,
  Title,
  Subtitle,
  PostImage,
  PostImageFrame,
  ImagePlaceholder,
  MetaSection,
  Meta,
  ActionSection,
  ActionButton,
  BookmarkButton,
  StatusBadge,
  EditButton,
} from "./PostCard.styles";


function PostCard({ post, onBookmarkToggle }: PostCardProps) {
  const navigate = useNavigate();

  const user = getLoggedInUser();

  const [liked, setLiked] = useState(post.isLiked ?? false);
  const [likeCount, setLikeCount] = useState(post.likeCount);

  const [bookmarked, setBookmarked] = useState(
    post.isBookmarked ?? false
  );
  const [isFollowing, setIsFollowing] = useState(post.isFollowing ?? false);

  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    setBookmarked(post.isBookmarked ?? false);
  }, [post.isBookmarked]);

  function handleCardClick() {
    navigate(`/post/${post.postGuid}`);
  }

  async function handleLike() {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    try {
      if (liked) 
        {
        await unlikePost(post.postGuid, user.userGuid);

        setLiked(false);
        setLikeCount((count) => count - 1);
      } 
      else
         {
        await likePost(post.postGuid, user.userGuid);

        setLiked(true);
        setLikeCount((count) => count + 1);
      }
    } catch (error) {
      console.error("Like failed", error);
    }
  }

  async function handleBookmark() {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    try {
      if (bookmarked) {
        await unbookmarkPost(post.postGuid, user.userGuid);

        setBookmarked(false);
        onBookmarkToggle?.(post.postGuid, false);
      } else {
        await bookmarkPost(post.postGuid, user.userGuid);

        setBookmarked(true);
        onBookmarkToggle?.(post.postGuid, true);
      }
    } catch (error) {
      console.error("Bookmark failed", error);
    }
  }

  async function handleFollowToggle() {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    try {
      if (isFollowing) {
        await unfollowUser(user.userGuid, post.authorGuid);
        setIsFollowing(false);
      } else {
        await followUser(user.userGuid, post.authorGuid);
        setIsFollowing(true);
      }
    } catch (error) {
      console.error("Follow action failed", error);
    }
  }

  return (
    <>
      <Card onClick={handleCardClick}>
        <PostMain>
          <AuthorSection>
            <AuthorDetails>
              <AuthorLink
                to={`/profile/${post.authorGuid}`}
                onClick={(event) => event.stopPropagation()}
              >
                <AuthorIcon aria-hidden="true">👤</AuthorIcon>
                <Author>{post.authorName}</Author>
              </AuthorLink>
              {user?.userGuid !== post.authorGuid && (
                <FollowButton
                  type="button"
                  $following={isFollowing}
                  onClick={(event) => {
                    event.stopPropagation();
                    handleFollowToggle();
                  }}
                  aria-label={isFollowing ? `Unfollow ${post.authorName}` : `Follow ${post.authorName}`}
                >
                  <span aria-hidden="true">{isFollowing ? "✓" : "+"}</span>
                  {isFollowing ? "Following" : "Follow"}
                </FollowButton>
              )}
            </AuthorDetails>
            <DateText>Posted on {new Date(post.createdOn).toLocaleDateString()}</DateText>
          </AuthorSection>

          <Title>{post.title}</Title>
          {post.subtitle && <Subtitle>{post.subtitle}</Subtitle>}
        </PostMain>

        <PostImageFrame>
          {post.imageUrl ? (
            <PostImage src={getPostImageUrl(post.imageUrl)} alt={post.title} />
          ) : (
            <ImagePlaceholder aria-hidden="false">▧</ImagePlaceholder>
          )}
        </PostImageFrame>

        <MetaSection>
          <Meta>{post.categoryName}</Meta>
          <Meta>{post.contentTypeName}</Meta>
          {post.status === "Draft" && (
            <StatusBadge $variant="draft">Draft</StatusBadge>
          )}
          {post.visibility === "Private" && (
            <StatusBadge>Private</StatusBadge>
          )}
        </MetaSection>

        <ActionSection>
          <ActionButton
            onClick={(event) => {
              event.stopPropagation();
              handleLike();
            }}
          >
            {liked ? "❤️" : "♡"} {likeCount}
          </ActionButton>

          <ActionButton
            onClick={(event) => {
              event.stopPropagation();
              navigate(`/post/${post.postGuid}`);
            }}
          >
            💬 {post.commentCount}
          </ActionButton>

          <BookmarkButton
            $active={bookmarked}
            onClick={(event) => { 
              event.stopPropagation();
              handleBookmark();
            }}
            title={bookmarked ? "Remove bookmark" : "Bookmark post"}
          >
           {bookmarked ? (
  <BookmarkCheck size={23} strokeWidth={2.2} />
) : (
  <Bookmark size={23} strokeWidth={2.2} />
)}
          </BookmarkButton>

          {user && post.authorGuid === user.userGuid && (
            <EditButton
              onClick={(event) => {
                event.stopPropagation();
                navigate(`/edit-blog/${post.postGuid}`);
              }}
              title="Edit this post"
            >
              ✏️ Edit
            </EditButton>
          )}
        </ActionSection>
      </Card>

      {showLoginModal && (
        <LoginRequiredModal
          onClose={() => setShowLoginModal(false)}
        />
      )}
    </>
  );
}

export default PostCard;
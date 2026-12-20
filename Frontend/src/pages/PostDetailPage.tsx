import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import type { Post } from "../types/Post";
import type { Comment } from "../types/Comment";

import {
  getPostByGuid,
  getComments,
  addComment,
  deleteComment,
  likePost,
  unlikePost,
  bookmarkPost,
  unbookmarkPost,
  getPostImageUrl,
} from "../services/postService";

import { getLoggedInUser } from "../services/authService";

import LoginRequiredModal from "../components/LoginRequiredModal";

import {
  Page,
  PostContainer,
  AuthorSection,
  Author,
  DateText,
  Title,
  Subtitle,
  PostImage,
  MetaSection,
  Meta,
  Content,
  ActionSection,
  ActionButton,
  BookmarkButton,
  EditButton,
  CommentsSection,
  CommentsTitle,
  CommentForm,
  CommentInput,
  CommentButton,
  CommentItem,
  CommentHeader,
  CommentAuthor,
  DeleteCommentButton,
  BackButton,
  CommentDate,
  CommentText,
  Message,
  ErrorMessage,
  EmptyComments,
} from "./PostDetailPage.styles";


//PostDetailPage

function PostDetailPage() {
  const { postGuid } = useParams();
  const navigate = useNavigate();
  const currentUser = getLoggedInUser();

  const [post, setPost] = useState<Post | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

 //LikeState

  const [liked, setLiked] = useState(false);

  const [likeCount, setLikeCount] = useState(0);

 //BookmarkState

  const [bookmarked, setBookmarked] = useState(false);

  //commentState
  const [comments, setComments] = useState<Comment[]>([]);  //store list of commenst

  const [commentText, setCommentText] = useState("");     //to store teh test wch user is typing to comment

  const [commentLoading, setCommentLoading] =  useState(false); //tracks whterh ea comment is currently being submiited
   
  const [deletingCommentGuid, setDeletingCommentGuid] =useState<string | null>(null);
    
  const [commentError, setCommentError] =useState("");   //stores an error message to display if sub,ission fails
    

//LoginModal

  const [showLoginModal, setShowLoginModal] =
    useState(false);

 //LoadPost
 
  useEffect(() => {
    if (!postGuid) {
      return;
    }

    const currentPostGuid = postGuid;

    async function loadPost() {
      try {
        setLoading(true);
        setError("");

        const user = getLoggedInUser();

        const data = await getPostByGuid(
          currentPostGuid,
          user?.userGuid
        );

        setPost(data);

        setLiked(data.isLiked ?? false);

        setLikeCount(data.likeCount);

        setBookmarked(
          data.isBookmarked ?? false
        );
      } catch (error) {
        console.error(
          "Failed to load post",
          error
        );

        setError("Failed to load post.");
      } finally {
        setLoading(false);
      }
    }

    loadPost();
  }, [postGuid]);

  //LoadComments

  useEffect(() => {
    if (!postGuid) {
      return;
    }

    const currentPostGuid = postGuid;

    async function loadComments() {
      try {
        const data =
          await getComments(currentPostGuid);

        setComments(data);
      } catch (error) {
        console.error(
          "Failed to load comments",
          error
        );
      }
    }

    loadComments();
  }, [postGuid]);

//Like

  async function handleLike() {
    const user = getLoggedInUser();

    if (!user) {
      setShowLoginModal(true);
      return;
    }

    if (!postGuid) {
      return;
    }

    try {
      if (liked) {
        await unlikePost(
          postGuid,
          user.userGuid
        );

        setLiked(false);

        setLikeCount(
          (count) => Math.max(0, count - 1)
        );
      } else {
        await likePost(
          postGuid,
          user.userGuid
        );

        setLiked(true);

        setLikeCount(
          (count) => count + 1
        );
      }
    } catch (error) {
      console.error(
        "Like failed",
        error
      );
    }
  }

 //Bookmark

  async function handleBookmark() {
    const user = getLoggedInUser();

    if (!user) {
      setShowLoginModal(true);
      return;
    }

    if (!postGuid) {
      return;
    }

    try {
      if (bookmarked) {
        await unbookmarkPost(
          postGuid,
          user.userGuid
        );

        setBookmarked(false);
      } else {
        await bookmarkPost(
          postGuid,
          user.userGuid
        );

        setBookmarked(true);
      }
    } catch (error) {
      console.error(
        "Bookmark failed",
        error
      );
    }
  }

 //Add comment

  async function handleAddComment(
    e: React.SyntheticEvent
  ) {
    e.preventDefault();

    const user = getLoggedInUser();

    // User must be logged in
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    if (!postGuid) {
      return;
    }

    const currentPostGuid = postGuid;

    // Validate comment
    if (!commentText.trim()) {
      setCommentError(
        "Comment cannot be empty."
      );

      return;
    }

    try {
      setCommentLoading(true);

      setCommentError("");

      // Add comment
      await addComment(
        currentPostGuid,
        user.userGuid,
        commentText.trim()
      );

      // Clear input
      setCommentText("");

      // Reload comments
      const updatedComments =
        await getComments(
          currentPostGuid
        );

      setComments(updatedComments);

      // Update comment count
      setPost((currentPost) => {
        if (!currentPost) {
          return currentPost;
        }

        return {
          ...currentPost,
          commentCount:
            currentPost.commentCount + 1,
        };
      });
    } catch (error) {
      console.error(
        "Failed to add comment:",
        error
      );

      setCommentError(
        "⚠️ Your comment could not be posted because it contains inappropriate language. Please revise your comment and try again."
      );
    } finally {
      setCommentLoading(false);
    }
  }

  async function handleDeleteComment(commentGuid: string) {
    if (!currentUser) {
      setShowLoginModal(true);
      return;
    }

    try {
      setDeletingCommentGuid(commentGuid);
      setCommentError("");
      await deleteComment(commentGuid, currentUser.userGuid);
      setComments((currentComments) =>
        currentComments.filter((comment) => comment.commentGuid !== commentGuid)
      );
      setPost((currentPost) => currentPost ? {
        ...currentPost,
        commentCount: Math.max(0, currentPost.commentCount - 1),
      } : currentPost);
    } catch (deleteError) {
      setCommentError(deleteError instanceof Error ? deleteError.message : "Failed to delete comment.");
    } finally {
      setDeletingCommentGuid(null);
    }
  }

  function handleBack() {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate("/");
  }

 //Loading

  if (loading) {
    return (
      <Page>
        <BackButton type="button" onClick={handleBack}>← Back</BackButton>
        <Message>
          Loading post...
        </Message>
      </Page>
    );
  }

 //error

  if (error || !post) {
    return (
      <Page>
        <BackButton type="button" onClick={handleBack}>← Back</BackButton>
        <Message>
          {error || "Post not found."}
        </Message>
      </Page>
    );
  }

  //Page

  return (
    <>
      <Page>
        <BackButton type="button" onClick={handleBack}>← Back</BackButton>
        <PostContainer>
          
          {/*AUTHOR*/}
          
          <AuthorSection>
            <Author>
              {post.authorName}
            </Author>

            <DateText>
              {new Date(
                post.createdOn
              ).toLocaleDateString()}
            </DateText>
          </AuthorSection>

         
          <Title>
            {post.title}
          </Title>

         
          {post.subtitle && (
            <Subtitle>
              {post.subtitle}
            </Subtitle>
          )}

        

          {post.imageUrl && (
            <PostImage
              src={getPostImageUrl(post.imageUrl)}
              alt={post.title}
            />
          )}

        

          <MetaSection>
            <Meta>
              {post.categoryName}
            </Meta>

            <Meta>
              {post.contentTypeName}
            </Meta>
          </MetaSection>

        

          <Content
            dangerouslySetInnerHTML={{
              __html: post.content,
            }}
          />

        

          <ActionSection>
            <ActionButton
              onClick={handleLike}
            >
              {liked ? "❤️" : "♡"}{" "}
              {likeCount}
            </ActionButton>

            <ActionButton
              onClick={() => {
                document
                  .getElementById("comments")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
              }}
            >
              💬 {post.commentCount}
            </ActionButton>

            <BookmarkButton
              $active={bookmarked}
              onClick={handleBookmark}
            >
              🔖
            </BookmarkButton>

            {currentUser && post.authorGuid === currentUser.userGuid && (
              <EditButton
                onClick={() => navigate(`/edit-blog/${post.postGuid}`)}
                title="Edit this blog"
              >
                ✏️ Edit Blog
              </EditButton>
            )}
          </ActionSection>

        
          <CommentsSection
            id="comments"
          >
            <CommentsTitle>
              Comments ({comments.length})
            </CommentsTitle>

            {/* COMMENT FORM */}

            <CommentForm
              onSubmit={handleAddComment}
            >
              <CommentInput
                placeholder="Write a comment..."
                value={commentText}
                onChange={(event) =>
                  setCommentText(
                    event.target.value
                  )
                }
              />

              <CommentButton
                type="submit"
                disabled={commentLoading}
              >
                {commentLoading
                  ? "Posting..."
                  : "Add Comment"}
              </CommentButton>

              {commentError && (
                <ErrorMessage>
                  {commentError}
                </ErrorMessage>
              )}
            </CommentForm>

            {/* EXISTING COMMENTS */}

            {comments.length === 0 ? (
              <EmptyComments>
                No comments yet. Be the first
                to comment!
              </EmptyComments>
            ) : (
              comments.map((comment) => (
                <CommentItem
                  key={comment.commentGuid}
                >
                  <CommentHeader>
                    <CommentAuthor>
                      {comment.userName}
                      {currentUser?.userGuid === comment.userGuid && (
                        <DeleteCommentButton
                          type="button"
                          disabled={deletingCommentGuid === comment.commentGuid}
                          onClick={() => handleDeleteComment(comment.commentGuid)}
                        >
                          {deletingCommentGuid === comment.commentGuid ? "Deleting..." : "Delete"}
                        </DeleteCommentButton>
                      )}
                    </CommentAuthor>

                    <CommentDate>
                      {new Date(
                        comment.createdOn
                      ).toLocaleDateString()}
                    </CommentDate>
                  </CommentHeader>

                  <CommentText>
                    {comment.commentText}
                  </CommentText>
                </CommentItem>
              ))
            )}
          </CommentsSection>
        </PostContainer>
      </Page>

  
      {showLoginModal && (
        <LoginRequiredModal
          onClose={() =>
            setShowLoginModal(false)
          }
        />
      )}
    </>
  );
}

export default PostDetailPage;
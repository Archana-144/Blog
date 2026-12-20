export interface Post{
    postGuid: string;
    title: string;
    subtitle:string|null;
  authorGuid: string;
  authorName: string;

  categoryGuid: string;
  categoryName: string;

  contentTypeGuid: string;
  contentTypeName: string;

  content: string;
  imageUrl: string | null;

  likeCount: number;
  isLiked?: boolean;
  
  isBookmarked?: boolean;

  commentCount: number;

  createdOn: string;

  isFollowing?: boolean;

  visibility?: string;
  status?: string;
}
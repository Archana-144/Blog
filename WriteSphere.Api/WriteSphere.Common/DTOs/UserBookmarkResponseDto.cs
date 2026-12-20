using System;
using System.Collections.Generic;
using System.Text;


namespace WriteSphere.Common.DTOs
{
    public class UserBookmarkResponseDto
    {
        public string PostGuid { get; set; }
        public string Title { get; set; }
        public string Subtitle { get; set; }

        public string AuthorGuid { get; set; }
        public string AuthorName { get; set; }

        public string CategoryGuid { get; set; }
        public string CategoryName { get; set; }

        public string ContentTypeGuid { get; set; }
        public string ContentTypeName { get; set; }

        public string Content { get; set; }
        public string ImageUrl { get; set; }

        public int LikeCount { get; set; }
        public bool IsLiked { get; set; }

        public int CommentCount { get; set; }

        public DateTime CreatedOn { get; set; }

        public bool IsBookmarked { get; set; }
    }
}
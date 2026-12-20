using System;
using System.Collections.Generic;
using System.Text;

namespace WriteSphere.Common.DTOs
{
    public class PostDetailDto
    {
        public string PostGuid { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string? Subtitle { get; set; }

        public string AuthorGuid { get; set; } = string.Empty;
        public string AuthorName { get; set; } = string.Empty;

        public string CategoryGuid { get; set; } = string.Empty;
        public string CategoryName { get; set; } = string.Empty;

        public string ContentTypeGuid { get; set; } = string.Empty;
        public string ContentTypeName { get; set; } = string.Empty;

        public string Content { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }

        public int LikeCount { get; set; }
        public int CommentCount { get; set; }

        public DateTime CreatedOn { get; set; }

        public bool IsFollowing { get; set; }
 
         public bool IsBookmarked { get; set; }

         public string Visibility { get; set; } = "Public";

         public string Status { get; set; } = "Published";
     }
}
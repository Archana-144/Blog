using System;
using System.Collections.Generic;
using System.Text;

namespace WriteSphere.Common.Models
{
    public class Post
    {
        public string? PostGuid { get; set; }

        public string AuthorGuid { get; set; }

        public string Title { get; set; }

        public string? Subtitle { get; set; }

        public string CategoryGuid { get; set; }

        public string ContentTypeGuid { get; set; }

        public DateTime CreatedOn { get; set; }

        public int CreatedBy { get; set; }

        public DateTime UpdatedOn { get; set; }

        public int UpdatedBy { get; set; }

        public bool IsActive { get; set; }

        public bool IsDeleted { get; set; }
    }
}

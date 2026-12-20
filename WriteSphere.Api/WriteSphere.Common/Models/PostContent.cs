using System;
using System.Collections.Generic;
using System.Text;

namespace WriteSphere.Common.Models
{
    public class PostContent
    {
        public string? PostContentGuid { get; set; }

        public string PostGuid { get; set; }

        public string Content { get; set; }

        public string? ImageUrl { get; set; }

        public string Visibility { get; set; }

        public string Status { get; set; }

        public DateTime CreatedOn { get; set; }

        public int CreatedBy { get; set; }

        public DateTime UpdatedOn { get; set; }

        public int UpdatedBy { get; set; }

        public bool IsActive { get; set; }

        public bool IsDeleted { get; set; }

    }
}

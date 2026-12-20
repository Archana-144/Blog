using System;
using System.Collections.Generic;
using System.Text;

namespace WriteSphere.Common.DTOs
{
    public class AdminPostDto
    {
        public string PostGuid { get; set; }
        public string Title { get; set; }
        public string? Subtitle { get; set; }

         
        public string AuthorName { get; set; }
        public string CategoryName { get; set; }
        public string ContentTypeName { get; set; }
        public string Content { get; set; }

        public string? ImageUrl { get; set; }
        public bool IsActive { get; set; }
        public bool IsDeleted { get; set; }
        public string? Status { get; set; }




    }
}

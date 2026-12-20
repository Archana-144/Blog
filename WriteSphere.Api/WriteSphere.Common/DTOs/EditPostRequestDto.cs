using System;
using System.Collections.Generic;
using System.Text;

using System.ComponentModel.DataAnnotations;

namespace WriteSphere.Common.DTOs
{
    public class EditPostRequestDto
    {
        [Required]
        public string AuthorGuid { get; set; }

        [Required]
        public string Title { get; set; }

        public string? Subtitle { get; set; }

        [Required]
        public string CategoryGuid { get; set; }

        [Required]
        public string ContentTypeGuid { get; set; }

        [Required]
        public string Content { get; set; }

        public string? ImageUrl { get; set; }
    }
}
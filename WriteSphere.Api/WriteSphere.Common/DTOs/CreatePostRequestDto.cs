using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace WriteSphere.Common.DTOs
{
    public class CreatePostRequestDto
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

        [Required]
        public string Visibility { get; set; }

        [Required]
        public string Status { get; set; }

        
    }

}


using System;
using System.Collections.Generic;
using System.Text;
using System.ComponentModel.DataAnnotations;

namespace WriteSphere.Common.DTOs
{
    public class UpdatePostStateRequestDto
    {
        [Required]
        public string AuthorGuid { get; set; }

        [Required]
        public string Visibility { get; set; }

        [Required]
        public string Status { get; set; }
    }
}

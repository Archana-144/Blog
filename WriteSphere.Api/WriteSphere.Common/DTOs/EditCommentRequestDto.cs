using System;
using System.Collections.Generic;
using System.Text;
using System.ComponentModel.DataAnnotations;

namespace WriteSphere.Common.DTOs
{
    public class EditCommentRequestDto
    {
        [Required]
        public string UserGuid { get; set; }

        [Required]
        public string CommentText { get; set; }
    }
}

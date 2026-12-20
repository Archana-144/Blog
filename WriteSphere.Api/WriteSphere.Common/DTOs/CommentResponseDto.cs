using System;
using System.Collections.Generic;
using System.Text;

namespace WriteSphere.Common.DTOs
{
    public class CommentResponseDto
    {
        public string CommentGuid { get; set; } = string.Empty;

        public string UserGuid { get; set; } = string.Empty;

        public string UserName { get; set; } = string.Empty;

        public string CommentText { get; set; } = string.Empty;

        public DateTime CreatedOn { get; set; }

        public DateTime UpdatedOn { get; set; }
    }
}

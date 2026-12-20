using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace WriteSphere.Common.DTOs
{
    public class FollowUserRequestDto
    {
        [Required]
        public string FollowerUserGuid { get; set; }

        [Required]
        public string FollowingUserGuid { get; set; }
    
}
}

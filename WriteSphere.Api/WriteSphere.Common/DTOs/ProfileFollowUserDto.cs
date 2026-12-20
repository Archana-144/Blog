using System;
using System.Collections.Generic;
using System.Text;

namespace WriteSphere.Common.DTOs
{
    public class ProfileFollowUserDto
    {
        public string UserGuid { get; set; }
        public string Name { get; set; }

        public bool IsFollowing { get; set; }
    }
}
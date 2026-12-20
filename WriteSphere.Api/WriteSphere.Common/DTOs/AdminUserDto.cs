using System;
using System.Collections.Generic;
using System.Text;

namespace WriteSphere.Common.DTOs
{
    public class AdminUserDto
    {
        public string UserGuid { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public bool IsActive { get; set; }
        public bool IsDeleted { get; set; }
    }
}

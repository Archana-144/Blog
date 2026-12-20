using System;
using System.Collections.Generic;
using System.Text;

namespace WriteSphere.Common.DTOs
{
    public class LoginResponseDto
    {
        public string UserGuid { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public bool IsAdmin { get; set; }
    }
}

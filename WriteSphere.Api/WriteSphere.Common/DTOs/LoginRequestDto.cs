using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Diagnostics.CodeAnalysis;
using System.Text;

namespace WriteSphere.Common.DTOs
{
    public class LoginRequestDto
    {
        [Required]
        [EmailAddress]
   
        public string Email  { get;set; } 
    }
}

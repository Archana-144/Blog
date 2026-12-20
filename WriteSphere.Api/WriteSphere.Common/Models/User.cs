using System;
using System.Collections.Generic;
using System.Text;

namespace WriteSphere.Common.Models
{
    public class User
    {

      
        public string UserGuid { get; set; }

        public string Name { get; set; }
         public string Email { get; set; }
        public DateTime CreatedOn { get; set; } 
        
        public DateTime UpdatedOn { get; set;}

        public int CreatedBy { get; set; }
        public int UpdatedBy { get; set; }
        public bool IsActive { get; set; }
        public bool IsDeleted { get; set; }
    }
}

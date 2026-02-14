using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace AnimalJoyAPI.DTOs
{
    public class User_DTO
    {
        public string FirebaseUid { get; set; }
        [Required] public string Name { get; set; }
        [Required] public string Email { get; set; }
    }
}

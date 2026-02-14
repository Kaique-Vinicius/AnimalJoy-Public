using System.ComponentModel.DataAnnotations;

namespace AnimalJoyAPI.DTOs
{
    public class UpdateUserDTO
    {
        [Required] public string Name { get; set; }
        
        [Required] public string Email { get; set; }
        
        public string PhoneNumber { get; set; }
        
        public string ImgUrl { get; set; }
    }
}
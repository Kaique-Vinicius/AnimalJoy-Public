using System.ComponentModel.DataAnnotations;

namespace AnimalJoyAPI.DTOs
{
    public class User_has_favoritesDTO
    {
        [Required] public int userID { get; set; }
        [Required] public int adID { get; set; }
    }
}
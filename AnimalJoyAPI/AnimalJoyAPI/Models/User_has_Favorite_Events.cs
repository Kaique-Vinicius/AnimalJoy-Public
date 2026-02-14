using System.ComponentModel.DataAnnotations.Schema;

namespace AnimalJoyAPI.Models
{
    [Table("User_has_Favorites_Events")]
    public class User_has_Favorite_Events
    {
         public int userID { get; set; }
         public int eventID { get; set; }
    }
}
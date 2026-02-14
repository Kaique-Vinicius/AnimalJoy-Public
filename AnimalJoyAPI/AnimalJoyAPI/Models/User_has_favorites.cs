using Dapper.Contrib.Extensions;

namespace AnimalJoyAPI.Models
{
    [Table("User_has_favorites")]
    public class User_has_favorites
    {
        public int userID { get; set; }
        
        [ExplicitKey]
        public int adID { get; set; }
    }
}
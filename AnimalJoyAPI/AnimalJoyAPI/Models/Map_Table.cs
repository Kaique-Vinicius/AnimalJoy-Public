using Dapper.Contrib.Extensions;

namespace AnimalJoyAPI.Models
{
    [Table("Map_Location")]
    public class Map_Table
    {
        [Key]
        public int ID { get; set; } 
        public float Latitude { get; set; }
        public float Longitude { get; set; }
    }
}
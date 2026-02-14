using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AnimalJoyAPI.Models
{
    [Table("Animal_Table")]
    public class Animal_Table
    {
        [Key]
        public int ID { get; set; }
        public int raceID { get; set; }
        public int sizeID { get; set; }
        public int specieID { get; set; }
    }
}
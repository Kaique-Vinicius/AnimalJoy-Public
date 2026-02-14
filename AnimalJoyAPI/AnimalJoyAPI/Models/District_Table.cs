using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AnimalJoyAPI.Models
{
    [Table("District_Table")]
    public class District_Table
    {
        [Key]
        public int ID { get; set; }
        public string districtName { get; set; }
    }
}
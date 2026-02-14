using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;

namespace AnimalJoyAPI.Models
{
    [Table("Size_Table")]
    public class Size_Table
    {
        [Key]
        public int ID { get; set; }
        public string Size { get; set; }
    }
}

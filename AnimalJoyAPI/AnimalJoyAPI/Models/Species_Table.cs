using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;

namespace AnimalJoyAPI.Models
{
    [Table("Species_Table")]
    public class Species_Table
    {
        [Key]
        public int ID { get; set; }
        public string speciesName { get; set; }
    }
}

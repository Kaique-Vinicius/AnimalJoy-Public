using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;

namespace AnimalJoyAPI.Models
{
    [Table("Race_Table")]
    public class Race_Table
    {
        [Key]
        public string ID { get; set; }
        public string RaceName { get; set; }
        public string specieID { get; set; }
    }
}

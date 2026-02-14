using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;

namespace AnimalJoyAPI.Models
{
    [Table("User_Table")]
    public class User_Table
    {
        [Key]
        public int ID { get; set; }
        public string userName { get; set; }
        public string userEmail { get; set; }
        public string userPhoneNumber { get; set; }
        public string userFirebase_UID { get; set; }
        public string userImgUrl { get; set; }
    }
}
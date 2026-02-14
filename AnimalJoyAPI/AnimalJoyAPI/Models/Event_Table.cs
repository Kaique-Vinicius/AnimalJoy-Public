using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.VisualBasic;

namespace AnimalJoyAPI.Models
{
    [Table("Events_Table")]
    public class Event_Table
    {
        [Key]
        public int ID { get; set; }
        public string eventName { get; set; }
        public string eventDescription { get; set; }
        public DateTime eventDate { get; set; }
        public DateTime eventDateEnd { get; set; }
        public string eventFireStore_imgUrl { get; set; }
        public int userID { get; set; }
        public int mapID { get; set; }
        public int districtID { get; set; }
    }
}
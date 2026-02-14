using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;

namespace AnimalJoyAPI.Models
{
    [Table("AdTable")]
    public class Ad_Table
    {
        [Key]
        public int ID { get; set; }
        public string adTitle { get; set; }
        public string adDescription { get; set; }
        public float adPrice { get; set; }
        public string ad_FireStore_imgUrl { get; set; }
        public bool isForAdoption { get; set; }
        public bool isMissing { get; set; }
        public int districtID { get; set; }
        public int userID { get; set; }
        public int mapID { get; set; }
        public int SpecieID { get; set; }
        public int RaceID { get; set; }
        public int SizeID { get; set; }
    }
}

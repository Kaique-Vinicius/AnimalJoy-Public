using System.ComponentModel.DataAnnotations;

namespace AnimalJoyAPI.DTOs
{
    public class AdvertisementDTO
    {
        [Required] public string adTitle { get; set; }
        [Required] public string adDescription { get; set; }
        public float adPrice { get; set; }
        public string ad_FireStore_imgUrl { get; set; }
        public bool isForAdoption { get; set; }
        public bool isMissing { get; set; }
        [Required] public int districtID { get; set; }
        [Required] public int userID { get; set; }
        public float lat { get; set; }
        public float lon { get; set; }
        public int SpecieID { get; set; }
        public int RaceID { get; set; }
        public int SizeID { get; set; }
    }
}
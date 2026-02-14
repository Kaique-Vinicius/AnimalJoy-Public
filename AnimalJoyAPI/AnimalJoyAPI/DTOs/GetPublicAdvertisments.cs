using System.ComponentModel.DataAnnotations;

namespace AnimalJoyAPI.DTOs
{
    public class GetPublicAdvertisments
    {
        [Required] public int ID { get; set; }
        [Required] public string adTitle { get; set; }
        [Required] public string ad_FireStore_imgUrl { get; set; }
        [Required] public bool isForAdoption { get; set; }
        [Required] public bool isMissing { get; set; }
        [Required] public int districtID { get; set; }
        [Required] public int SizeID { get; set; }
        [Required] public int RaceID { get; set; }
        [Required] public int SpecieID { get; set; }
        [Required] public float adPrice { get; set; }
        [Required] public int userID { get; set; }
        [Required] public string districtName { get; set; }
    }
}
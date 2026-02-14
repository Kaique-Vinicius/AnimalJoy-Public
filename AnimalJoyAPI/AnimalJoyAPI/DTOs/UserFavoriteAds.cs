using System.ComponentModel.DataAnnotations;

namespace AnimalJoyAPI.DTOs
{
    public class UserFavoriteAds
    {
        [Required] public int ID { get; set; }
        [Required] public string adTitle { get; set; }
        [Required] public float adPrice { get; set; }
        [Required] public string ad_FireStore_imgUrl { get; set; }
        [Required] public int isForAdoption { get; set; }
        [Required] public int isMissing { get; set; }
        [Required] public string districtName { get; set; }
    }
}
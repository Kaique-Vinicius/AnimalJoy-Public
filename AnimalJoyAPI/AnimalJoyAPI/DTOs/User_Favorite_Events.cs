using System;
using System.ComponentModel.DataAnnotations;

namespace AnimalJoyAPI.DTOs
{
    public class User_Favorite_Events
    {
        [Required] public int id { get; set; }
        [Required] public string eventName { get; set; }
        [Required] public string eventFireStore_imgUrl { get; set; }
        [Required] public DateTime eventDate { get; set; }
        [Required] public DateTime eventDateEnd { get; set; }
        [Required] public string districtName { get; set; }
    }
}
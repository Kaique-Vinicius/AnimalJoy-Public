using System;
using System.ComponentModel.DataAnnotations;
using Microsoft.VisualBasic;

namespace AnimalJoyAPI.DTOs
{
    public class GetPublicEvents
    {
        [Required] public int ID { get; set; }
        [Required] public string eventName { get; set; }
        [Required] public DateTime eventDate { get; set; }
        [Required] public DateTime eventDateEnd { get; set; }
        [Required] public string eventFireStore_imgUrl { get; set; }
        [Required] public string districtName { get; set; }
        [Required] public int userID { get; set; }
    }
}
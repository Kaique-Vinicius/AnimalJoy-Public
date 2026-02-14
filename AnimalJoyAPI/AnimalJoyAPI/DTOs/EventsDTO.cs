using System;
using System.ComponentModel.DataAnnotations;
using Microsoft.VisualBasic;

namespace AnimalJoyAPI.DTOs
{
    public class EventsDTO
    {
        [Required] public string eventName { get; set; }
        [Required] public string eventDescription { get; set; }
        [Required] public DateTime eventDate { get; set; }
        [Required] public DateTime eventDateEnd { get; set; }
        [Required] public string eventFireStore_imgUrl { get; set; }
        [Required] public int userID { get; set; }
        [Required] public int districtID { get; set; }
        [Required] public float lat { get; set; }
        [Required] public float lon { get; set; }
        
    }
}
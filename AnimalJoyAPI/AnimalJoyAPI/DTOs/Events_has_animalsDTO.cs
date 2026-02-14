using System.ComponentModel.DataAnnotations;

namespace AnimalJoyAPI.DTOs
{
    public class Events_has_animalsDTO
    {
        [Required] public int animalID { get; set; }
        [Required] public int eventID { get; set; }
    }
}
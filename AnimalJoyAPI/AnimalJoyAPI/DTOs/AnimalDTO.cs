using System.ComponentModel.DataAnnotations;

namespace AnimalJoyAPI.DTOs
{
    public class AnimalDTO
    {
        [Required] public int raceID { get; set; }
        [Required] public int sizeID { get; set; }
        [Required] public int specieID { get; set; }
    }
}
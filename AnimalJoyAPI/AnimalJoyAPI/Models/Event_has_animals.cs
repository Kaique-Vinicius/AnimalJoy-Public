using System.ComponentModel.DataAnnotations.Schema;

namespace AnimalJoyAPI.Models
{
    [Table("Event_has_animals")]
    public class Event_has_animals
    {
        public int animalID { get; set; }
        public int eventID { get; set; }
    }
}
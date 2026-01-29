using System.ComponentModel.DataAnnotations;

namespace doankick.Models
{
    public class Payload
    {
        [Key]
        public int Id { get; set; }
        public string Type { get; set; } = "SQLi";
        public string AttackString { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
    }
}

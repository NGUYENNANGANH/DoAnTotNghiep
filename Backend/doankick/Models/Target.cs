using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Diagnostics.Contracts;

namespace doankick.Models
{
    public class Target
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [Url(ErrorMessage = "URL không hợp lệ")]
        public string Url { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; } = DateTime.Now;

        // khoa ngoai den User
        public int UserId { get; set; }
        [ForeignKey("UserId")]
        public User? User { get; set; }
    }
}

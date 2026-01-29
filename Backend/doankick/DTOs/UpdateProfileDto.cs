using System.ComponentModel.DataAnnotations;

namespace doankick.DTOs
{
    public class UpdateProfileDto
    {
        [Required(ErrorMessage = "Họ và tên không được để trống")]
        [MaxLength(100)]
        public string FullName { get; set; } = string.Empty;
    }
}

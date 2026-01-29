using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Runtime.CompilerServices;

namespace doankick.Models
{
    public class ScanSession
    {
        [Key]
        public int Id { get; set; }

        public DateTime StartTime { get; set; } = DateTime.Now;
        public DateTime? EndTime { get; set; }


        // pending, Running, Completed
        public String Status { get; set; } = "Pending";


        // khoa ngoai den Target
        public int TargetID { get; set; }
        [ForeignKey("TargetID")]
        public Target? Target { get; set; }


    }
}



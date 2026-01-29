using System.Reflection;

namespace doankick.DTOs
{
  
        public class CreateTargetDto
        {
            public string Url { get; set; } = string.Empty;
            public string Description { get; set; } = string.Empty;
        }
        public class TargetResponseDto
        {
            public int Id { get; set; }
            public string Url { get; set; } = string.Empty;
            public string Description { get; set; } = string.Empty;
            public DateTime CreatedAt { get; set; }
     
        }
    
}


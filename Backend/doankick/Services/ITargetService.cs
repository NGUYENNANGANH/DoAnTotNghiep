using doankick.DTOs;

namespace doankick.Services
{
    public interface ITargetService
    {
        Task<TargetResponseDto> AddTargetAsync(int userId, CreateTargetDto request);
        Task<IEnumerable<TargetResponseDto>> GetMyTargetsAsync(int userId);
        Task<bool> DeleteTargetAsync(int userId, int targetId);
    }
}

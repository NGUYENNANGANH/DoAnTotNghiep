using doankick.DTOs;
using doankick.Models;

namespace doankick.Services
{
    public interface IAdminServices
    {
        Task<IEnumerable<UserDto>> GetAllUsersAsync();
        Task<(bool IsSuccess, string Messeage)> ToglleBlockUserAsync(int id);

    }
}

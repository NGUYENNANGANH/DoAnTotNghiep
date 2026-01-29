using doankick.DTOs;
using doankick.Repositories;
namespace doankick.Services

{
    public class AdminService: IAdminServices
    {
        private readonly IUserRepository _userRepo;
        public AdminService(IUserRepository userRepo)
        {
            _userRepo = userRepo;
        }
        public async Task<IEnumerable<DTOs.UserDto>> GetAllUsersAsync()
        {
            var users = await _userRepo.GetAllUsersAsync();
            return users.Select(u => new UserDto
            {
                Id = u.Id,
                Username = u.Username,
                Email = u.Email,
                FullName = u.FullName,
                Role = u.Role,
                IsLocked = u.IsLocked,
                CreatedAt = u.CreatedAt
            });
        }
        public async Task<(bool IsSuccess, string Messeage)> ToglleBlockUserAsync(int id)
        {
            var user = await _userRepo.GetUserByIdAsync(id);
            if(user == null)
            {
                    return (false, "User không tồn tại");

            }
            user.IsLocked = !user.IsLocked;
            await _userRepo.UpdateUserAsync(user);
            string status = user.IsLocked ? "khóa" : "mở khóa";
            return (true, $"Đã {status} tài khoản thành công");
        }

    }
}

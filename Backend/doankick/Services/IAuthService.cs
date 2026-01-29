using doankick.DTOs;


namespace doankick.Services
{
    public interface IAuthService
    {
        Task<string> RegisterAsync(RegisterDto request);
        Task<string?> LoginAsync(LoginDto request);
        Task<UserProfileDto?> GetUserProfileAsync(int userId);

        Task<bool> UpdateProfileAsync(int userId, UpdateProfileDto request);


    }
}

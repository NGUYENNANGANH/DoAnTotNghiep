using doankick.Models;

namespace doankick.Repositories
{
    public interface IUserRepository
    {
        Task<User?> GetUserByEmailAsync(string email);

        Task<bool> EmailExistsAsync(string email);

        Task<bool> UsernameExistsAsync(string username);
        Task CreateUserAsync(User user);


        Task<IEnumerable<User>> GetAllUsersAsync();
        Task<User?> GetUserByIdAsync(int Id);
        Task UpdateUserAsync(User user);

    }
     
}

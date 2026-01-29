using doankick.Models;
namespace doankick.Repositories
{
    public interface ITargetRepository
    {
        Task AddAsync(Target target);
        Task DeleteAsync(Target target);
        Task <Target?> GetByIdAsync (int id);
        Task<IEnumerable<Target>> GetAllAsync(int UserId);

    }
}

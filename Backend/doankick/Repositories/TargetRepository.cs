using doankick.Data;
using doankick.Models;
using Microsoft.EntityFrameworkCore;
using System;

namespace doankick.Repositories
{
    public class TargetRepository:ITargetRepository
    {
        private readonly AppDbContext _context;
        public TargetRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task AddAsync(Target target)
        {
            _context.Targets.Add(target);
            await _context.SaveChangesAsync();

        }
        public async Task DeleteAsync(Target target)
        {
            _context.Targets.Remove(target);
            await _context.SaveChangesAsync();

        }
        public async Task<Target?> GetByIdAsync(int id)
        {
               return await _context.Targets.FindAsync(id);

        }
        public async Task<IEnumerable<Target>> GetAllAsync(int userId)
        {
            return await _context.Targets
                             .Where(t => t.UserId == userId)
                             .OrderByDescending(t => t.CreatedAt)
                             .ToListAsync();

        }
    }
}

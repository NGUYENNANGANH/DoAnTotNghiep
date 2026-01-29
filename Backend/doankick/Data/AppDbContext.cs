using doankick.Models;
using Microsoft.EntityFrameworkCore;

namespace doankick.Data
{
    public class AppDbContext:DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }
        public DbSet<User> Users { get; set; }
        public DbSet<Target> Targets { get; set; }
        public DbSet<ScanSession> ScanSessions { get; set; }
        public DbSet<Vulnerability> Vulnerabilities { get; set; }
        public DbSet<Payload> Payloads { get; set; }

       
    }
}

using doankick.DTOs;
using doankick.Models;
using doankick.Repositories;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace doankick.Services
{
    public class AuthService: IAuthService
    {

        private readonly IUserRepository _userRepo;
        private readonly IConfiguration _config;
        public AuthService(IUserRepository userRepo, IConfiguration config)
        {
            _userRepo = userRepo;
            _config = config;
        }

        public async Task<string> RegisterAsync(RegisterDto request)
        {
            if (await _userRepo.EmailExistsAsync(request.Email))
            {
                return "Email đã tồn tại";
            }
            if(await _userRepo.UsernameExistsAsync(request.Username))
            {
                return "Tên đăng nhập đã tồn tại";

            }
            // ma hoa mat khau
            string passwordHash = BCrypt.Net.BCrypt.HashPassword(request.Password);

            var User = new User
            {
                Username = request.Username,
                Email = request.Email,
                PasswordHash = passwordHash,
                FullName = request.FullName,
                Role = "User"
            };
            await _userRepo.CreateUserAsync(User);
            return "Thành Công";
        }
       

        public async Task<string?> LoginAsync(LoginDto request)
        {
            var user = await _userRepo.GetUserByEmailAsync(request.Email);
            if (user == null)
            {
                return null;
            }
            if (user.IsLocked)
            {
                return "Tài khoản đã bị khóa";
            }
            return CreateToken(user);
            
        }
      
        private string CreateToken(User user)
        {
            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Name, user.Username),
                new Claim(ClaimTypes.Role, user.Role)
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(
                _config.GetSection("AppSettings:Token").Value!));

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha512Signature);

            var token = new JwtSecurityToken(
                claims: claims,
                expires: DateTime.Now.AddDays(1), 
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
        public async Task<UserProfileDto> GetUserProfileAsync(int userId)
        {
            var user = await _userRepo.GetUserByIdAsync(userId);
            if (user == null) return null;

            return new UserProfileDto
            {
               
                Username = user.Username,
                Email = user.Email,
                FullName = user.FullName,
                Role = user.Role,
                CreatedAt = user.CreatedAt

            };
        }
        public async Task<User?> GetUserByIdAsync(int userId)
        {
            return await _userRepo.GetUserByIdAsync(userId);
        }
        public async Task<bool> UpdateProfileAsync(int userId, UpdateProfileDto request)
        {
            var user = await _userRepo.GetUserByIdAsync(userId);
            if (user == null) return false;
            user .FullName = request.FullName;
            await _userRepo.UpdateUserAsync(user);
            return true;
        }

    }
}


using doankick.DTOs;
using doankick.Repositories;
using doankick.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Reflection;
using System.Security.Claims;
using static System.Runtime.InteropServices.JavaScript.JSType;



//Task<string> RegisterAsync(RegisterDto request);
//Task<string?> LoginAsync(LoginDto request);

namespace doankick.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;


        public AuthController(IAuthService authService)
        {
            _authService = authService;

        }
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto request)
        {
            var result = await _authService.RegisterAsync(request);
            if (result == "Thành công")
            {
                return Ok(new { message = "Đăng kí thành công" });
            }
            return BadRequest(new { message = result });

        }
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto request)
        {
            var result = await _authService.LoginAsync(request);
            if (result == null)
            {
                return Unauthorized(new { message = "Sai email hoặc mật khẩu." });
            }
            if (result == "LOCKED")
            {
                return StatusCode(403, new { message = "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ quản trị viên." });

            }
            return Ok(new { token = result });



        }
        [HttpPost("Profile")]
        // bat buoc phai co token
        [Authorize]
        public async Task<IActionResult> GetProfile()
        {
            // lay user id tu token
            var idClaim = User.FindFirst(ClaimTypes.NameIdentifier);
            if (idClaim == null)
            {
                return Unauthorized(new { message = "Token không hợp lệ." });
            }

            int userId = int.Parse(idClaim.Value);

            var profile = await _authService.GetUserProfileAsync(userId);
            if (profile == null) return NotFound("Không tìm thấy thông tin người dùng");
            return Ok(profile);
        }

        [HttpPost("Logout")]
        [Authorize]
        public IActionResult Logout()
        {
            // xoa token o client
            return Ok(new { message = "Đăng xuất thành công." });
        }
       

        [HttpPut("profile")]
        [Authorize]
        public async Task<IActionResult> UpdateProfile([FromBody] UpdateProfileDto request)
        {
            var idClaim = User.FindFirst(ClaimTypes.NameIdentifier);
            if (idClaim == null)
            {
                return Unauthorized(new { message = "Token không hợp lệ." });
            }
            int userId = int.Parse(idClaim.Value);
            var updatedProfile = await _authService.UpdateProfileAsync(userId, request);
            if (!updatedProfile)
            {
                return BadRequest(new { message = "Lỗi: Không tìm thấy người dùng." });
            }
            return Ok(new { message = "Cập nhật thông tin thành công!" });

        }
    }
}



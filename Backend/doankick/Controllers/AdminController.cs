using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using doankick.Services;

namespace doankick.Controllers
{
    [Route("api/[Controller]")]
    [ApiController]

    [Authorize(Roles = "Admin")]
    public class AdminController: ControllerBase
    {
            private readonly IAdminServices _adminService;
            public AdminController(IAdminServices adminService)
            {
                _adminService = adminService;
            }

            // xem danh xanh nguoi dung
            [HttpGet("user")]
            public async Task<IActionResult> GetAllUser()
            {
                var users = await _adminService.GetAllUsersAsync();
                return Ok(users);
            }

          // Cap nhat trang thai khoa tai khoan nguoi dung
        [HttpPut("user/{id}/lock")]
            public async Task<IActionResult> ToggleLockUser(int id)
            {
                var result = await _adminService.ToglleBlockUserAsync(id);
                if (!result.IsSuccess)
                {
                    return BadRequest(new { message = result.Messeage });
                }
                return Ok(new { message = result.Messeage });

            }


    }
}

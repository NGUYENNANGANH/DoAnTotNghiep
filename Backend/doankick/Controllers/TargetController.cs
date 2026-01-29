
using doankick.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using doankick.DTOs;

namespace doankick.Controllers
{

    [Route("api/[Controller]")]
    [ApiController]
    [Authorize]
    public class TargetController: ControllerBase
    {
      private readonly ITargetService _targetService;
      public TargetController(ITargetService targetService)
      {
        _targetService = targetService;
      }

        private int GetUserId()
        {
            var idClaim = User.FindFirst(ClaimTypes.NameIdentifier);
            if (idClaim == null)
            {
                throw new UnauthorizedAccessException("Token không hợp lệ.");
            }
            return int.Parse(idClaim.Value);
        }

      [HttpGet]
      public async Task<IActionResult> GetMyTargets()
      {

            try
            {
                int UserId = GetUserId();
                var targets = await _targetService.GetMyTargetsAsync(UserId);
                return Ok(targets);

            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(new { message = ex.Message });
            }
           
      }
      [HttpPost]
      public async Task<IActionResult> CreateTarget([FromBody] CreateTargetDto request)
      {
            if (string.IsNullOrEmpty(request.Url))
            {
                return BadRequest(new { message = "URL không được để trống." });
            }
            try
            {
                int UserId = GetUserId();
                var target = await _targetService.AddTargetAsync(UserId, request);
                return Ok(target);
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(new { message = ex.Message });
            }

        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTarget(int id)
        {
            try
            {
                int UserId = GetUserId();
                var result = await _targetService.DeleteTargetAsync(UserId, id);
                if (!result)
                {
                    return NotFound(new { message = "Mục tiêu không tồn tại hoặc bạn không có quyền xóa." });
                }
                return Ok(new { message = "Xóa mục tiêu thành công." });
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(new { message = ex.Message });
            }
        }


    }
}

using doankick.Models;
using doankick.Repositories;
using System.Collections.Generic;
using System.ComponentModel;
using System.Reflection;
using System.Security.AccessControl;
using doankick.DTOs;

namespace doankick.Services
{
    public class TargetService: ITargetService
    {

        private readonly ITargetRepository _targetRepo;
        public TargetService(ITargetRepository targetRepo)
        {
            _targetRepo = targetRepo;
        }
        public async Task<TargetResponseDto> AddTargetAsync(int userId, CreateTargetDto request)
        {

            var newTarget = new Target
            {
                Url = request.Url,
                Description = request.Description,
                UserId = userId,
                CreatedAt = DateTime.UtcNow
            };
            await _targetRepo.AddAsync(newTarget);

            return new TargetResponseDto
            {
                Id = newTarget.Id,
                Url = newTarget.Url,
                Description = newTarget.Description,
                CreatedAt = newTarget.CreatedAt
            };


        }
        public async Task<IEnumerable<TargetResponseDto>> GetMyTargetsAsync(int userId)
        {
            var targets = await _targetRepo.GetAllAsync(userId);
            return targets.Select(t => new TargetResponseDto
            {
                Id = t.Id,
                Url = t.Url,
                Description = t.Description,
                CreatedAt = t.CreatedAt
            });
        }
        public async Task<bool> DeleteTargetAsync(int userId, int targetId)
        {
            var target = await _targetRepo.GetByIdAsync(targetId);
            if (target == null || target.UserId != userId)
            {
                return false;
            }
            await _targetRepo.DeleteAsync(target);
            return true;

        }

    }
}

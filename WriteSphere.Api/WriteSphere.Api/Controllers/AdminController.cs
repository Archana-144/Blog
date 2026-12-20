using WriteSphere.Common.DTOs;
using WriteSphere.Services.Abstraction;
using Microsoft.AspNetCore.Mvc;
using WriteSphere.Store.Abstraction;
using Microsoft.AspNetCore.Http.HttpResults;

namespace WriteSphere.Api.Controllers

{   [ApiController]
    [Route("api/[controller]")]
    public class AdminController : ControllerBase
    {
        private readonly IAdminService _adminService;
        public AdminController(IAdminService adminService)
        {
            _adminService = adminService;

        }
       
        [HttpGet("users")]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _adminService.GetAllUsersAsync();

            return Ok(users);
        }
        [HttpGet("posts")]
        public async Task<IActionResult> GetAllPosts()
        {
            var posts = await _adminService.GetAllPostsAsync();
            return Ok(posts);
        }

        [HttpPut("posts/{postGuid}/remove")]
        public async Task<IActionResult> RemovePost(string postGuid)
        {
            var isRemoved = await _adminService.RemovePostAsync(postGuid);

            if (!isRemoved)
            {
                return Conflict(new
                {
                    message = "Post is already removed or does not exist"
                });
            }
            return Ok(new
            {
                message = "Post removed successfully"
            });
        }

        [HttpPut("posts/{postGuid}/restore")]
        public async Task<IActionResult> RestorePost(string postGuid)
        {
            var isRestored = await _adminService.RestorePostAsync(postGuid);

            if (!isRestored)
            {
                return Conflict(new
                {
                    message = "Post does not exist or could not be restored"
                });
            }
            return Ok(new
            {
                message = "Post restored successfully"
            });
        }

        [HttpPut("users/{userGuid}/deactivate")]
        public async Task<IActionResult> DeactivateUser(string userGuid)
        {
            var isDeactivated = await _adminService.DeactivateUserAsync(userGuid);

            if (!isDeactivated)
            {
                return Conflict(new
                {
                    message = "User does not exist or could not be deactivated"
                });
            }
            return Ok(new
            {
                message = "User deactivated successfully"
            });
        }

        [HttpPut("users/{userGuid}/reactivate")]
        public async Task<IActionResult> ReactivateUser(string userGuid)
        {
            var isReactivated = await _adminService.ReactivateUserAsync(userGuid);

            if (!isReactivated)
            {
                return Conflict(new
                {
                    message = "User does not exist or could not be reactivated"
                });
            }
            return Ok(new
            {
                message = "User reactivated successfully"
            });
        }
    }
}

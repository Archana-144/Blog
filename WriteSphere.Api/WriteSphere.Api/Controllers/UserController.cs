using Microsoft.AspNetCore.Mvc;
using WriteSphere.Services.Abstraction;
using WriteSphere.Services.Implementation;
using WriteSphere.Common.DTOs;
using Microsoft.Identity.Client;


namespace WriteSphere.Api.Controllers

{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController: ControllerBase
    {
        private readonly IUserService _userService;

        public UserController(IUserService userService)
        {
            _userService = userService;
        }
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequestDto request)
        {
            try
            {
                var response = await _userService.LoginAsync(request);

                if (response == null)
                {
                    return NotFound(new { message = "User not found" });
                }

                return Ok(response);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }
     
        [HttpPost("follow")]
        public async Task<IActionResult> FollowUser(FollowUserRequestDto request)
        {
            await _userService.FollowUserAsync(
                request.FollowerUserGuid,
                request.FollowingUserGuid);

            return Ok(new
            {
                message = "User followed successfully."
            });
        }

        [HttpDelete("follow")]
        public async Task<IActionResult> UnfollowUser(FollowUserRequestDto request)
        {
            await _userService.UnfollowUserAsync(request.FollowerUserGuid, request.FollowingUserGuid);
       
            return Ok(new
            {
                message = "User unfollowed successfully."
            });
        }
        [HttpPost("like/{postGuid}")]
        public async Task<IActionResult> LikePost(string postGuid, [FromQuery] string userGuid)
        {
            await _userService.LikePostAsync(userGuid, postGuid);

            return Ok(new
            {
                message = "Post liked ."
            });
        }

        [HttpDelete("like/{postGuid}")]
        public async Task<IActionResult> UnlikePost(string postGuid, [FromQuery] string userGuid)
        {
            await _userService.UnlikePostAsync(userGuid, postGuid);

            return Ok(new
            {
                message = "Post unliked."
            });
        }
        [HttpPost("comments/{postGuid}")]
        public async Task<IActionResult> AddComment(string postGuid, AddCommentRequestDto request)
        {
            await _userService.AddCommentAsync(postGuid, request);

            return Ok(new
            {
                message = "Comment added successfully."
            });
        }

        [HttpPut("comments/{commentGuid}")]
        public async Task<IActionResult> EditComment(string commentGuid, EditCommentRequestDto request)
        {
            await _userService.EditCommentAsync(commentGuid, request);

            return Ok(new
            {
                message = "Comment updated successfully."
            });
        }

        [HttpDelete("comments/{commentGuid}")]
        public async Task<IActionResult> DeleteComment(string commentGuid, [FromQuery] string userGuid)
        {
            await _userService.DeleteCommentAsync(commentGuid, userGuid);

            return Ok(new
            {
                message = "Comment deleted successfully."
            });
        }

        [HttpPost("bookmark/{postGuid}")]
        public async Task<IActionResult> BookmarkPost(string postGuid, [FromQuery] string userGuid)
        {
            await _userService.BookmarkPostAsync(userGuid, postGuid);

            return Ok(new
            {
                message = "Post bookmarked successfully."
            });
        }

        [HttpDelete("bookmark/{postGuid}")]
        public async Task<IActionResult> RemoveBookmark(string postGuid, [FromQuery] string userGuid)
        {
            await _userService.RemoveBookmarkAsync(userGuid, postGuid);

            return Ok(new
            {
                message = "Bookmark removed successfully."
            });
        }

        [HttpGet("{profileUserGuid}/profile")]
        public async Task<IActionResult> GetUserProfile(string profileUserGuid, [FromQuery] string viewerUserGuid)

        {
            var profile = await _userService.GetUserProfileAsync(profileUserGuid, viewerUserGuid);

            return Ok(profile);
        }

        [HttpPut("users/{userGuid}/deactivate")]
        public async Task<IActionResult> DeactivateUser(string userGuid)
        {
            await _userService.DeactivateUserAsync(userGuid);

            return Ok(new
            {
                message = "User deactivated successfully."
            });
        }
        [HttpPost("send-otp")]
        public async Task<IActionResult> SendOtp([FromQuery] string email)
        {
            try

            {

                await _userService.SendOtpAsync(email);

                return Ok(new
                {
                    message = "OTP sent successfully."
                });
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new
                {
                    message = ex.Message
                });
            }
        }

        [HttpPost("verify-otp")]
        public async Task<IActionResult> VerifyOtp(
  VerifyEmailOtpRequestDto request)
        {
            var isValid = await _userService.VerifyEmailOtpAsync(
                request.Email,
                request.Name,
                request.OtpCode);

            if (!isValid)
            {
                return BadRequest(new
                {
                    message = "Invalid or expired OTP."
                });
            }

            return Ok(new
            {
                message = "OTP verified successfully,User Can Login."
            });
        }
        [HttpPost("resend-otp")]
        public async Task<IActionResult> ResendOtp([FromQuery] string email)
        {
            try
            {
                await _userService.SendOtpAsync(email);

                return Ok(new
                {
                    message = "A new OTP has been sent successfully."
                });
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new
                {
                    message = ex.Message
                });
            }
        }
        [HttpGet("bookmarks")]
        public async Task<IActionResult> GetUserBookmarks([FromQuery] string userGuid)
        {
            var bookmarks = await _userService.GetUserBookmarksAsync(userGuid);

            return Ok(bookmarks);
        }
    }

    }           
    
    


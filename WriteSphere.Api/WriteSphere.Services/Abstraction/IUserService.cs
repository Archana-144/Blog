using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;

namespace WriteSphere.Services.Abstraction
{
    public interface IUserService
    {
        Task<LoginResponseDto?> LoginAsync(LoginRequestDto request);
        Task<RegisterResponseDto> RegisterAsync(RegisterUserRequestDto request);
        Task FollowUserAsync(string followerUserGuid, string followingUserGuid);
        Task UnfollowUserAsync(string followerUserGuid, string followingUserGuid);
        Task LikePostAsync(
            string userGuid,
            string postGuid);

        Task UnlikePostAsync(
            string userGuid,
            string postGuid);
        Task AddCommentAsync(
    string postGuid,
    AddCommentRequestDto request);

        Task EditCommentAsync(
            string commentGuid,
            EditCommentRequestDto request);

        Task DeleteCommentAsync(
            string commentGuid,
            string userGuid);
        Task BookmarkPostAsync(
    string userGuid,
    string postGuid);

        Task RemoveBookmarkAsync(
            string userGuid,
            string postGuid);
        Task<UserProfileDto> GetUserProfileAsync(
    string profileUserGuid,
    string viewerUserGuid);
        Task DeactivateUserAsync(string userGuid);
      
        Task<bool> VerifyEmailOtpAsync(
            string email,string name,
            string otpCode);

        Task SendOtpAsync(string email);
        Task<List<UserBookmarkResponseDto>> GetUserBookmarksAsync(string userGuid);


    }
}

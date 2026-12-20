using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;
using WriteSphere.Common.Models;

namespace WriteSphere.Store.Abstraction
{
    public  interface IUserStore
    {
        Task<User?> GetUserByEmailAsync(string email);
        Task<bool> DoesUserExistAsync(string email);
        Task CreateUserAsync(User user);
        Task FollowUserAsync(string followerUserGuid, string followingUserGuid);
        Task UnfollowUserAsync(string followerUserGuid, string followingUserGuid);
        Task LikePostAsync(string userGuid, string postGuid);
        Task UnlikePostAsync(string userGuid, string postGuid);
        Task AddCommentAsync(string postGuid, AddCommentRequestDto request);
        Task EditCommentAsync(string commentGuid, EditCommentRequestDto request);
        Task DeleteCommentAsync(string commentGuid, string userGuid);
        Task BookmarkPostAsync(string userGuid, string postGuid);
        Task RemoveBookmarkAsync(string userGuid, string postGuid);
        Task<UserProfileDto> GetUserProfileAsync(string profileUserGuid, string viewerUserGuid);
        Task DeactivateUserAsync(string userGuid);
        Task CreateEmailOtpAsync(string email, string otpCode, DateTime expiresOn);
        Task<bool> VerifyEmailOtpAsync(string email, string name, string otpCode);
        Task<List<UserBookmarkResponseDto>> GetUserBookmarksAsync(string userGuid);


    }
}

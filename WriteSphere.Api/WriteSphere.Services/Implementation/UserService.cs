using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;
using WriteSphere.Common.Models;
using WriteSphere.Services.Abstraction;
using WriteSphere.Store.Abstraction;




namespace WriteSphere.Services.Implementation
{
    public class UserService : IUserService

    {
        private readonly IUserStore _userStore;
        private readonly IEmailService _emailService;
        private readonly IConfiguration _configuration;

        public UserService(
            IUserStore userStore,
            IEmailService emailService,
            IConfiguration configuration)
        {
            _userStore = userStore;
            _emailService = emailService;
            _configuration = configuration;
        }

        public async Task<LoginResponseDto?> LoginAsync(LoginRequestDto request)
        {
            var user = await _userStore.GetUserByEmailAsync(request.Email);
            if (user == null)
            {
                return null;
            }

            if (!user.IsActive || user.IsDeleted)
            {
                throw new InvalidOperationException("User is deactivated");
            }

            var adminEmail = _configuration["AdminSettings:AdminEmail"]?.Trim();
            var isAdmin = !string.IsNullOrEmpty(adminEmail) &&
                          string.Equals(user.Email.Trim(), adminEmail, StringComparison.OrdinalIgnoreCase);

            var response = new LoginResponseDto
            {
                UserGuid = user.UserGuid,
                Name = user.Name,
                Email = user.Email,
                IsAdmin = isAdmin
            };
            return response;
        }
        public async Task<RegisterResponseDto> RegisterAsync(RegisterUserRequestDto request)
        {
            var userExists = await _userStore.DoesUserExistAsync(request.Email);
            if (userExists)
            {
                return new RegisterResponseDto
                {
                    Message = "user already registered.Please Login."
                };

            }
            var user = new User
            {
                Name = request.Name,
                Email = request.Email,
                CreatedOn = DateTime.UtcNow,
                CreatedBy =1,
                UpdatedOn = DateTime.UtcNow,
                UpdatedBy = 1,
                IsActive = true,
                IsDeleted = false
            };

            await _userStore.CreateUserAsync(user);

            return new RegisterResponseDto
            {
                Message = "User registered successfully."

            };

        }
        public async Task FollowUserAsync(string followerUserGuid, string followingUserGuid)

        {
            await _userStore.FollowUserAsync(followerUserGuid, followingUserGuid);

        }

        public async Task UnfollowUserAsync(string followerUserGuid, string followingUserGuid)

        {
            await _userStore.UnfollowUserAsync(followerUserGuid, followingUserGuid);
        }

        public async Task LikePostAsync(
    string userGuid,
    string postGuid)
        {
            await _userStore.LikePostAsync(
                userGuid,
                postGuid);
        }

        public async Task UnlikePostAsync(
            string userGuid,
            string postGuid)
        {
            await _userStore.UnlikePostAsync(
                userGuid,
                postGuid);
        }
        public async Task AddCommentAsync(
    string postGuid,
    AddCommentRequestDto request)
        {
            await _userStore.AddCommentAsync(
                postGuid,
                request);
        }
        public async Task EditCommentAsync(
    string commentGuid,
    EditCommentRequestDto request)
        {
            await _userStore.EditCommentAsync(
                commentGuid,
                request);
        }
        public async Task DeleteCommentAsync(
    string commentGuid,
    string userGuid)
        {
            await _userStore.DeleteCommentAsync(
                commentGuid,
                userGuid);
        }
        public async Task BookmarkPostAsync(
    string userGuid,
    string postGuid)
        {
            await _userStore.BookmarkPostAsync(
                userGuid,
                postGuid);
        }

        public async Task RemoveBookmarkAsync(
            string userGuid,
            string postGuid)
        {
            await _userStore.RemoveBookmarkAsync(
                userGuid,
                postGuid);
        }
        public async Task<UserProfileDto> GetUserProfileAsync(
    string profileUserGuid,
    string viewerUserGuid)
        {
            return await _userStore.GetUserProfileAsync(
                profileUserGuid,
                viewerUserGuid);
        }
        public async Task DeactivateUserAsync(string userGuid)
        {
            await _userStore.DeactivateUserAsync(userGuid);
        }

        public async Task SendOtpAsync(string email)
        {
            var otpCode =
                Random.Shared.Next(100000, 1000000).ToString();

            var expiresOn =
                DateTime.Now.AddMinutes(5);

            try
            {
                await _userStore.CreateEmailOtpAsync(
                    email,
                    otpCode,
                    expiresOn);
            }
            catch (SqlException ex) when (ex.Number == 50007)
            {
                throw new InvalidOperationException(
                    "User is deactivated. Please contact administrator.");
            }
            catch (SqlException ex) when (ex.Number == 50006)
            {
                throw new InvalidOperationException(
                    "User already registered. Please login.");
            }

            await _emailService.SendOtpEmailAsync(
                email,
                otpCode);
        }

      
        public async Task<bool> VerifyEmailOtpAsync(string email, string name, string otpCode)

        {
            var isValid = await _userStore.VerifyEmailOtpAsync(email, name, otpCode);

            if (!isValid)
            {
                return false;
            }

            var request = new RegisterUserRequestDto
            {
                Name = name,
                Email = email
            };

            var response = await RegisterAsync(request);

            return response != null;
        }
      


        public async Task<List<UserBookmarkResponseDto>> GetUserBookmarksAsync(string userGuid)
        {
            return await _userStore.GetUserBookmarksAsync(userGuid);
        }




    }
    }

   

using Microsoft.Data.SqlClient; 
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using System.Text;
using WriteSphere.Common.DTOs;
using WriteSphere.Common.Models;
using WriteSphere.Store.Abstraction;


namespace WriteSphere.Store.Implementation
{
    public class UserStore : BaseStore, IUserStore
    {
        public UserStore(IConfiguration configuration) : base(configuration)
        {
        }

        public async Task<User?> GetUserByEmailAsync(string email)
        {
            try
            {
                using var connection = await GetOpenConnectionAsync();

                using var command = new SqlCommand("uspGetUserByEmail", connection);
                command.CommandType = CommandType.StoredProcedure;

                command.Parameters.Add("@Email", SqlDbType.VarChar, 250).Value = email;

                using var reader = await command.ExecuteReaderAsync();

                if (!await reader.ReadAsync())
                {
                    return null;
                }

                var user = new User
                {
                    UserGuid = reader.GetString(reader.GetOrdinal("UserGuid")),
                    Name = reader.GetString(reader.GetOrdinal("Name")),
                    Email = reader.GetString(reader.GetOrdinal("Email")),
                    CreatedOn = reader.GetDateTime(reader.GetOrdinal("CreatedOn")),
                    CreatedBy = reader.GetInt32(reader.GetOrdinal("CreatedBy")),
                    UpdatedOn = reader.GetDateTime(reader.GetOrdinal("UpdatedOn")),
                    UpdatedBy = reader.GetInt32(reader.GetOrdinal("UpdatedBy")),
                    IsActive = reader.GetBoolean(reader.GetOrdinal("IsActive")),
                    IsDeleted = reader.GetBoolean(reader.GetOrdinal("IsDeleted"))
                };
                return user;
            }
            catch (SqlException)
            {
                throw;
            }
        }

        public async Task<bool> DoesUserExistAsync(string email)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspDoesUserExist", connection);
            command.CommandType = CommandType.StoredProcedure;
            command.Parameters.Add("@Email", SqlDbType.VarChar, 250).Value = email;
            var result = await command.ExecuteScalarAsync();
            return Convert.ToBoolean(result);
        }

        public async Task CreateUserAsync(User user)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspCreateUser", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@Name", SqlDbType.VarChar, 100).Value = user.Name;
            command.Parameters.Add("@Email", SqlDbType.VarChar, 250).Value = user.Email;
            command.Parameters.Add("@CreatedOn", SqlDbType.DateTime).Value = user.CreatedOn;
            command.Parameters.Add("@CreatedBy", SqlDbType.Int).Value = user.CreatedBy;
            command.Parameters.Add("@UpdatedOn", SqlDbType.DateTime).Value = user.UpdatedOn;
            command.Parameters.Add("@UpdatedBy", SqlDbType.Int).Value = user.UpdatedBy;
            command.Parameters.Add("@IsActive", SqlDbType.Bit).Value = user.IsActive;
            command.Parameters.Add("@IsDeleted", SqlDbType.Bit).Value = user.IsDeleted;

            await command.ExecuteNonQueryAsync();
        }

        public async Task FollowUserAsync(string followerUserGuid, string followingUserGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspFollowUser", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@FollowerUserGuid", SqlDbType.VarChar, 32).Value = followerUserGuid;
            command.Parameters.Add("@FollowingUserGuid", SqlDbType.VarChar, 32).Value = followingUserGuid;

            await command.ExecuteNonQueryAsync();
        }

        public async Task UnfollowUserAsync(string followerUserGuid, string followingUserGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspUnfollowUser", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@FollowerUserGuid", SqlDbType.VarChar, 32).Value = followerUserGuid;
            command.Parameters.Add("@FollowingUserGuid", SqlDbType.VarChar, 32).Value = followingUserGuid;

            await command.ExecuteNonQueryAsync();
        }

        public async Task LikePostAsync(string userGuid, string postGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspLikePost", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@UserGuid", SqlDbType.VarChar, 32).Value = userGuid;
            command.Parameters.Add("@PostGuid", SqlDbType.VarChar, 32).Value = postGuid;

            await command.ExecuteNonQueryAsync();
        }

        public async Task UnlikePostAsync(string userGuid, string postGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspUnlikePost", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@UserGuid", SqlDbType.VarChar, 32).Value = userGuid;
            command.Parameters.Add("@PostGuid", SqlDbType.VarChar, 32).Value = postGuid;

            await command.ExecuteNonQueryAsync();
        }

        public async Task AddCommentAsync(string postGuid, AddCommentRequestDto request)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspAddComment", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@PostGuid", SqlDbType.VarChar, 32).Value = postGuid;
            command.Parameters.Add("@UserGuid", SqlDbType.VarChar, 32).Value = request.UserGuid;
            command.Parameters.Add("@CommentText", SqlDbType.VarChar).Value = request.CommentText;

            await command.ExecuteNonQueryAsync();
        }

        public async Task EditCommentAsync(string commentGuid, EditCommentRequestDto request)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspEditComment", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@CommentGuid", SqlDbType.VarChar, 32).Value = commentGuid;
            command.Parameters.Add("@UserGuid", SqlDbType.VarChar, 32).Value = request.UserGuid;
            command.Parameters.Add("@CommentText", SqlDbType.VarChar).Value = request.CommentText;

            await command.ExecuteNonQueryAsync();
        }

        public async Task DeleteCommentAsync(string commentGuid, string userGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspDeleteComment", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@CommentGuid", SqlDbType.VarChar, 32).Value = commentGuid;
            command.Parameters.Add("@UserGuid", SqlDbType.VarChar, 32).Value = userGuid;

            await command.ExecuteNonQueryAsync();
        }

        public async Task BookmarkPostAsync(string userGuid, string postGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspBookmarkPost", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@UserGuid", SqlDbType.VarChar, 32).Value = userGuid;
            command.Parameters.Add("@PostGuid", SqlDbType.VarChar, 32).Value = postGuid;

            await command.ExecuteNonQueryAsync();
        }

        public async Task RemoveBookmarkAsync(string userGuid, string postGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspRemoveBookmark", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@UserGuid", SqlDbType.VarChar, 32).Value = userGuid;
            command.Parameters.Add("@PostGuid", SqlDbType.VarChar, 32).Value = postGuid;

            await command.ExecuteNonQueryAsync();
        }

        public async Task<UserProfileDto> GetUserProfileAsync(string profileUserGuid, string viewerUserGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspGetUserProfile", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.AddWithValue("@ProfileUserGuid", profileUserGuid);
            command.Parameters.AddWithValue("@ViewerUserGuid", viewerUserGuid);

            using var reader = await command.ExecuteReaderAsync();

            var profile = new UserProfileDto();

            // RESULT SET 1 - PROFILE DETAILS
            if (await reader.ReadAsync())
            {
                profile.UserGuid = reader.GetString(reader.GetOrdinal("UserGuid"));
                profile.Name = reader.GetString(reader.GetOrdinal("Name"));
                profile.Email = reader.GetString(reader.GetOrdinal("Email"));
                profile.FollowersCount = reader.GetInt32(reader.GetOrdinal("FollowersCount"));
                profile.FollowingCount = reader.GetInt32(reader.GetOrdinal("FollowingCount"));
            }

            // RESULT SET 2 - PUBLIC POSTS
            await reader.NextResultAsync();
            while (await reader.ReadAsync())
            {
                profile.PublicPosts.Add(MapPost(reader));
            }

            // RESULT SET 3 - DRAFTS
            await reader.NextResultAsync();
            while (await reader.ReadAsync())
            {
                profile.Drafts.Add(MapPost(reader));
            }

            // RESULT SET 4 - PRIVATE POSTS
            await reader.NextResultAsync();
            while (await reader.ReadAsync())
            {
                profile.PrivatePosts.Add(MapPost(reader));
            }

            // RESULT SET 5 - BOOKMARKED POSTS
            await reader.NextResultAsync();
            while (await reader.ReadAsync())
            {
                var post = MapPost(reader);
                post.IsBookmarked = true;
                profile.BookmarkedPosts.Add(post);
            }

            // RESULT SET 6 - FOLLOWERS
            await reader.NextResultAsync();
            while (await reader.ReadAsync())
            {
                profile.Followers.Add(new ProfileFollowUserDto
                {
                    UserGuid = reader.GetString(reader.GetOrdinal("UserGuid")),
                    Name = reader.GetString(reader.GetOrdinal("Name")),
                    IsFollowing = reader.GetBoolean(reader.GetOrdinal("IsFollowing"))
                });
            }

            // RESULT SET 7 - FOLLOWING
            await reader.NextResultAsync();
            while (await reader.ReadAsync())
            {
                profile.Following.Add(new ProfileFollowUserDto
                {
                    UserGuid = reader.GetString(reader.GetOrdinal("UserGuid")),
                    Name = reader.GetString(reader.GetOrdinal("Name")),
                    IsFollowing = reader.GetBoolean(reader.GetOrdinal("IsFollowing"))
                });
            }

            return profile;
        }

        private RandomFeedPostDto MapPost(SqlDataReader reader)
        {
            return new RandomFeedPostDto
            {
                PostGuid = reader.GetString(reader.GetOrdinal("PostGuid")),
                Title = reader.GetString(reader.GetOrdinal("Title")),
                Subtitle = reader.IsDBNull(reader.GetOrdinal("Subtitle"))
                    ? null
                    : reader.GetString(reader.GetOrdinal("Subtitle")),
                AuthorGuid = reader.GetString(reader.GetOrdinal("AuthorGuid")),
                AuthorName = reader.GetString(reader.GetOrdinal("AuthorName")),
                CategoryGuid = reader.GetString(reader.GetOrdinal("CategoryGuid")),
                CategoryName = reader.GetString(reader.GetOrdinal("CategoryName")),
                ContentTypeGuid = reader.GetString(reader.GetOrdinal("ContentTypeGuid")),
                ContentTypeName = reader.GetString(reader.GetOrdinal("ContentTypeName")),
                Content = reader.GetString(reader.GetOrdinal("Content")),
                ImageUrl = reader.IsDBNull(reader.GetOrdinal("ImageUrl"))
                    ? null
                    : reader.GetString(reader.GetOrdinal("ImageUrl")),
                LikeCount = reader.GetInt32(reader.GetOrdinal("LikeCount")),
                CommentCount = reader.GetInt32(reader.GetOrdinal("CommentCount")),
                CreatedOn = reader.GetDateTime(reader.GetOrdinal("CreatedOn"))
            };
        }

        public async Task DeactivateUserAsync(string userGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspDeactivateUser", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.AddWithValue("@UserGuid", userGuid);

            await command.ExecuteNonQueryAsync();
        }

        public async Task CreateEmailOtpAsync(string email, string otpCode, DateTime expiresOn)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspCreateEmailOtp", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.AddWithValue("@Email", email);
            command.Parameters.AddWithValue("@OtpCode", otpCode);
            command.Parameters.AddWithValue("@ExpiresOn", expiresOn);

            await command.ExecuteNonQueryAsync();
        }

        public async Task<bool> VerifyEmailOtpAsync(string email, string name, string otpCode)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspVerifyEmailOtp", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.AddWithValue("@Email", email);
            command.Parameters.AddWithValue("@Name", name);
            command.Parameters.AddWithValue("@OtpCode", otpCode);

            var result = await command.ExecuteScalarAsync();
            return Convert.ToBoolean(result);
        }

        public async Task<List<UserBookmarkResponseDto>> GetUserBookmarksAsync(string userGuid)
        {
            var bookmarks = new List<UserBookmarkResponseDto>();

            using var connection = await GetOpenConnectionAsync();
            using var command = new SqlCommand("uspGetUserBookmarks", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.AddWithValue("@UserGuid", userGuid);

            using var reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                bookmarks.Add(new UserBookmarkResponseDto
                {
                    PostGuid = reader["PostGuid"].ToString()!,
                    Title = reader["Title"].ToString()!,
                    Subtitle = reader["Subtitle"] == DBNull.Value
                        ? null
                        : reader["Subtitle"].ToString(),
                    AuthorGuid = reader["AuthorGuid"].ToString()!,
                    AuthorName = reader["AuthorName"].ToString()!,
                    CategoryGuid = reader["CategoryGuid"].ToString()!,
                    CategoryName = reader["CategoryName"].ToString()!,
                    ContentTypeGuid = reader["ContentTypeGuid"].ToString()!,
                    ContentTypeName = reader["ContentTypeName"].ToString()!,
                    Content = reader["Content"].ToString()!,
                    ImageUrl = reader["ImageUrl"] == DBNull.Value
                        ? null
                        : reader["ImageUrl"].ToString(),
                    LikeCount = Convert.ToInt32(reader["LikeCount"]),
                    IsLiked = Convert.ToBoolean(reader["IsLiked"]),
                    CommentCount = Convert.ToInt32(reader["CommentCount"]),
                    CreatedOn = Convert.ToDateTime(reader["CreatedOn"]),
                    IsBookmarked = Convert.ToBoolean(reader["IsBookmarked"])
                });
            }

            return bookmarks;
        }
    }
}
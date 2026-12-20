using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using Microsoft.Identity.Client;
using System;
using System.Collections.Generic;
using System.Data;
using System.Text;
using WriteSphere.Common.Models;
using WriteSphere.Common.DTOs;
using WriteSphere.Store.Abstraction;

namespace WriteSphere.Store.Implementation
{
    public class PostStore : BaseStore, IPostStore
    {
        public PostStore(IConfiguration configuration) : base(configuration)
        {
        }

        public async Task CreatePostAsync(Post post, PostContent postContent)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspCreatePost", connection);
            command.CommandType = System.Data.CommandType.StoredProcedure;
            command.Parameters.Add("@AuthorGuid", System.Data.SqlDbType.VarChar, 32).Value = post.AuthorGuid;
            command.Parameters.Add("@Title", SqlDbType.VarChar, 250).Value = post.Title;
            command.Parameters.Add("@Subtitle", SqlDbType.VarChar, 500).Value = (object?)post.Subtitle ?? DBNull.Value;
            command.Parameters.Add("@CategoryGuid", SqlDbType.VarChar, 32).Value = post.CategoryGuid;
            command.Parameters.Add("@ContentTypeGuid", SqlDbType.VarChar, 32).Value = post.ContentTypeGuid;
            command.Parameters.Add("@Content", SqlDbType.NVarChar).Value = postContent.Content;
            command.Parameters.Add("@ImageUrl", SqlDbType.VarChar, 1000).Value = (object?)postContent.ImageUrl ?? DBNull.Value;
            command.Parameters.Add("@Visibility", SqlDbType.VarChar, 50).Value = postContent.Visibility;
            command.Parameters.Add("@Status", SqlDbType.VarChar, 50).Value = postContent.Status;

            await command.ExecuteNonQueryAsync();
        }

        public async Task<List<RandomFeedPostDto>> GetRandomFeedAsync(
            string? userGuid,
            string? categoryGuid,
            string? contentTypeGuid,
            string? sortBy)
        {
            var posts = new List<RandomFeedPostDto>();

            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspGetRandomFeed", connection);
            command.CommandType = CommandType.StoredProcedure;
            command.Parameters.AddWithValue("@UserGuid", (object?)userGuid ?? DBNull.Value);
            command.Parameters.Add("@CategoryGuid", SqlDbType.VarChar, 32).Value = (object?)categoryGuid ?? DBNull.Value;
            command.Parameters.Add("@ContentTypeGuid", SqlDbType.VarChar, 32).Value = (object?)contentTypeGuid ?? DBNull.Value;
            command.Parameters.Add("@SortBy", SqlDbType.VarChar, 50).Value = (object?)sortBy ?? DBNull.Value;

            using var reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                var post = new RandomFeedPostDto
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
                    IsLiked = Convert.ToBoolean(reader["IsLiked"]),
                    IsBookmarked = Convert.ToBoolean(reader["IsBookmarked"]),
                    IsFollowing = Convert.ToBoolean(reader["IsFollowing"]),
                    CommentCount = reader.GetInt32(reader.GetOrdinal("CommentCount")),
                    CreatedOn = reader.GetDateTime(reader.GetOrdinal("CreatedOn"))
                };

                posts.Add(post);
            }

            return posts;
        }

        public async Task<List<RandomFeedPostDto>> GetFollowingFeedAsync(
            string userGuid,
            string? categoryGuid,
            string? contentTypeGuid,
            string? sortBy,
            string? keyword = null)
        {
            var posts = new List<RandomFeedPostDto>();

            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspGetFollowingFeed", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@UserGuid", SqlDbType.VarChar, 32).Value = userGuid;
            command.Parameters.Add("@CategoryGuid", SqlDbType.VarChar, 32).Value = (object?)categoryGuid ?? DBNull.Value;
            command.Parameters.Add("@ContentTypeGuid", SqlDbType.VarChar, 32).Value = (object?)contentTypeGuid ?? DBNull.Value;
            command.Parameters.Add("@SortBy", SqlDbType.VarChar, 50).Value = (object?)sortBy ?? DBNull.Value;
            command.Parameters.Add("@Keyword", SqlDbType.VarChar, 250).Value = (object?)keyword ?? DBNull.Value;

            using var reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                var post = new RandomFeedPostDto
                {
                    PostGuid = reader.GetString(reader.GetOrdinal("PostGuid")),
                    Title = reader.GetString(reader.GetOrdinal("Title")),
                    Subtitle = reader.IsDBNull(reader.GetOrdinal("Subtitle")) ? null : reader.GetString(reader.GetOrdinal("Subtitle")),
                    AuthorGuid = reader.GetString(reader.GetOrdinal("AuthorGuid")),
                    AuthorName = reader.GetString(reader.GetOrdinal("AuthorName")),
                    CategoryGuid = reader.GetString(reader.GetOrdinal("CategoryGuid")),
                    CategoryName = reader.GetString(reader.GetOrdinal("CategoryName")),
                    ContentTypeGuid = reader.GetString(reader.GetOrdinal("ContentTypeGuid")),
                    ContentTypeName = reader.GetString(reader.GetOrdinal("ContentTypeName")),
                    Content = reader.GetString(reader.GetOrdinal("Content")),
                    ImageUrl = reader.IsDBNull(reader.GetOrdinal("ImageUrl")) ? null : reader.GetString(reader.GetOrdinal("ImageUrl")),
                    LikeCount = reader.GetInt32(reader.GetOrdinal("LikeCount")),
                    IsLiked = Convert.ToBoolean(reader["IsLiked"]),
                    IsBookmarked = Convert.ToBoolean(reader["IsBookmarked"]),
                    IsFollowing = Convert.ToBoolean(reader["IsFollowing"]),
                    CommentCount = reader.GetInt32(reader.GetOrdinal("CommentCount")),
                    CreatedOn = reader.GetDateTime(reader.GetOrdinal("CreatedOn"))
                };
                posts.Add(post);
            }

            return posts;
        }

        public async Task EditPostAsync(string postGuid, EditPostRequestDto request)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspEditPost", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@PostGuid", SqlDbType.VarChar, 32).Value = postGuid;
            command.Parameters.Add("@AuthorGuid", SqlDbType.VarChar, 32).Value = request.AuthorGuid;
            command.Parameters.Add("@Title", SqlDbType.VarChar, 250).Value = request.Title;
            command.Parameters.Add("@Subtitle", SqlDbType.VarChar, 500).Value = (object?)request.Subtitle ?? DBNull.Value;
            command.Parameters.Add("@CategoryGuid", SqlDbType.VarChar, 32).Value = request.CategoryGuid;
            command.Parameters.Add("@ContentTypeGuid", SqlDbType.VarChar, 32).Value = request.ContentTypeGuid;
            command.Parameters.Add("@Content", SqlDbType.NVarChar).Value = request.Content;
            command.Parameters.Add("@ImageUrl", SqlDbType.VarChar, 1000).Value = (object?)request.ImageUrl ?? DBNull.Value;

            await command.ExecuteNonQueryAsync();
        }

        public async Task UpdatePostStateAsync(string postGuid, UpdatePostStateRequestDto request)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspUpdatePostState", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@PostGuid", SqlDbType.VarChar, 32).Value = postGuid;
            command.Parameters.Add("@AuthorGuid", SqlDbType.VarChar, 32).Value = request.AuthorGuid;
            command.Parameters.Add("@Visibility", SqlDbType.VarChar, 50).Value = request.Visibility;
            command.Parameters.Add("@Status", SqlDbType.VarChar, 50).Value = request.Status;

            await command.ExecuteNonQueryAsync();
        }

        public async Task<List<RandomFeedPostDto>> SearchPostsAsync(string keyword, string? userGuid = null)
        {
            var posts = new List<RandomFeedPostDto>();

            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspSearchPosts", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.AddWithValue("@Keyword", keyword);
            command.Parameters.Add("@UserGuid", SqlDbType.VarChar, 32).Value = (object?)userGuid ?? DBNull.Value;

            using var reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                posts.Add(new RandomFeedPostDto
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
                    IsLiked = Convert.ToBoolean(reader["IsLiked"]),
                    IsBookmarked = Convert.ToBoolean(reader["IsBookmarked"]),
                    IsFollowing = Convert.ToBoolean(reader["IsFollowing"]),
                    CommentCount = reader.GetInt32(reader.GetOrdinal("CommentCount")),
                    CreatedOn = reader.GetDateTime(reader.GetOrdinal("CreatedOn"))
                });
            }

            return posts;
        }

        public async Task<PostDetailDto?> GetPostByGuidAsync(string postGuid, string? userGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using SqlCommand command = new SqlCommand("uspGetPostByGuid", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.AddWithValue("@PostGuid", postGuid);
            command.Parameters.AddWithValue("@UserGuid", (object?)userGuid ?? DBNull.Value);

            using SqlDataReader reader = await command.ExecuteReaderAsync();

            if (!await reader.ReadAsync())
            {
                return null;
            }

            return new PostDetailDto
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
                CommentCount = Convert.ToInt32(reader["CommentCount"]),
                CreatedOn = Convert.ToDateTime(reader["CreatedOn"]),
                IsFollowing = Convert.ToBoolean(reader["IsFollowing"]),
                IsBookmarked = Convert.ToBoolean(reader["IsBookmarked"]),
                Visibility = reader.IsDBNull(reader.GetOrdinal("Visibility"))
                    ? "Public"
                    : reader.GetString(reader.GetOrdinal("Visibility")),
                Status = reader.IsDBNull(reader.GetOrdinal("Status"))
                    ? "Published"
                    : reader.GetString(reader.GetOrdinal("Status"))
            };
        }

        public async Task<List<CommentResponseDto>> GetCommentsByPostGuidAsync(string postGuid)
        {
            var comments = new List<CommentResponseDto>();

            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspGetCommentsByPostGuid", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.AddWithValue("@PostGuid", postGuid);

            using var reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                comments.Add(new CommentResponseDto
                {
                    CommentGuid = reader["CommentGuid"].ToString()!,
                    UserGuid = reader["UserGuid"].ToString()!,
                    UserName = reader["UserName"].ToString()!,
                    CommentText = reader["CommentText"].ToString()!,
                    CreatedOn = Convert.ToDateTime(reader["CreatedOn"]),
                    UpdatedOn = Convert.ToDateTime(reader["UpdatedOn"])
                });
            }

            return comments;
        }
    }
}
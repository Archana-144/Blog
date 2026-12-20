using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;
using WriteSphere.Store.Abstraction;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;


namespace WriteSphere.Store.Implementation
{
    public class AdminStore : BaseStore, IAdminStore
    {
        public AdminStore(IConfiguration configuration) : base(configuration)
        {

        }

        public async Task<List<AdminUserDto>> GetAllUsersAsync()
        {
            var users = new List<AdminUserDto>();

            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspGetAllUsers", connection);
            command.CommandType = System.Data.CommandType.StoredProcedure;

            using var reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                var user = new AdminUserDto
                {
                    UserGuid = reader.GetString(reader.GetOrdinal("UserGuid")),
                    Name = reader.GetString(reader.GetOrdinal("Name")),
                    Email = reader.GetString(reader.GetOrdinal("Email")),
                    IsActive = reader.GetBoolean(reader.GetOrdinal("IsActive")),
                    IsDeleted = reader.GetBoolean(reader.GetOrdinal("IsDeleted"))
                };
                users.Add(user);
            }
            return users;
        }

        public async Task<List<AdminPostDto>> GetAllPostsAsync()
        {
            var posts = new List<AdminPostDto>();

            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspGetAllAdminPosts", connection);
            command.CommandType = System.Data.CommandType.StoredProcedure;

            using var reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                var post = new AdminPostDto
                {
                    PostGuid = reader.GetString(reader.GetOrdinal("PostGuid")),
                    Title = reader.GetString(reader.GetOrdinal("Title")),
                    Subtitle = reader.IsDBNull(reader.GetOrdinal("Subtitle")) ? null : reader.GetString(reader.GetOrdinal("Subtitle")),
                    AuthorName = reader.GetString(reader.GetOrdinal("AuthorName")),
                    CategoryName = reader.GetString(reader.GetOrdinal("CategoryName")),
                    ContentTypeName = reader.GetString(reader.GetOrdinal("ContentTypeName")),
                    Content = reader.GetString(reader.GetOrdinal("Content")),
                    ImageUrl = reader.IsDBNull(reader.GetOrdinal("ImageUrl")) ? null : reader.GetString(reader.GetOrdinal("ImageUrl")),
                    IsActive = reader.GetBoolean(reader.GetOrdinal("IsActive")),
                    IsDeleted = reader.GetBoolean(reader.GetOrdinal("IsDeleted")),
                    Status = reader.IsDBNull(reader.GetOrdinal("Status")) ? null : reader.GetString(reader.GetOrdinal("Status"))
                };

                posts.Add(post);
            }
            return posts;
        }

        public async Task<bool> RemovePostAsync(string postGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspRemoveAdminPost", connection);
            command.CommandType = System.Data.CommandType.StoredProcedure;

            command.Parameters.Add("@PostGuid", System.Data.SqlDbType.VarChar, 32).Value = postGuid;
            var result = await command.ExecuteScalarAsync();
            return Convert.ToBoolean(result);
        }

        public async Task<bool> RestorePostAsync(string postGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspRestoreAdminPost", connection);
            command.CommandType = System.Data.CommandType.StoredProcedure;

            command.Parameters.Add("@PostGuid", System.Data.SqlDbType.VarChar, 32).Value = postGuid;
            var result = await command.ExecuteScalarAsync();
            return Convert.ToBoolean(result);
        }

        public async Task<bool> DeactivateUserAsync(string userGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspDeactivateUser", connection);
            command.CommandType = System.Data.CommandType.StoredProcedure;

            command.Parameters.Add("@UserGuid", System.Data.SqlDbType.VarChar, 32).Value = userGuid;
            var result = await command.ExecuteScalarAsync();
            return Convert.ToBoolean(result);
        }

        public async Task<bool> ReactivateUserAsync(string userGuid)
        {
            using var connection = await GetOpenConnectionAsync();

            using var command = new SqlCommand("uspReactivateUser", connection);
            command.CommandType = System.Data.CommandType.StoredProcedure;

            command.Parameters.Add("@UserGuid", System.Data.SqlDbType.VarChar, 32).Value = userGuid;
            var result = await command.ExecuteScalarAsync();
            return Convert.ToBoolean(result);
        }
    }
}


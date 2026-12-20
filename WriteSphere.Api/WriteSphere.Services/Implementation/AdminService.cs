using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Services.Abstraction;
using WriteSphere.Common.DTOs;
using WriteSphere.Store.Abstraction;

namespace WriteSphere.Services.Implementation
{
    public class AdminService : IAdminService
    {
        private readonly IAdminStore _adminstore;
        public AdminService(IAdminStore adminStore)
        {
            _adminstore = adminStore;

        }
        public async Task<List<AdminUserDto>> GetAllUsersAsync()
        {
            var users = await _adminstore.GetAllUsersAsync();
            return users;
        }
        public async Task<List<AdminPostDto>> GetAllPostsAsync()
        {
            var posts = await _adminstore.GetAllPostsAsync();
            return posts;
        }
        public async Task<bool> RemovePostAsync(string postGuid)
        {
            var isRemoved = await _adminstore.RemovePostAsync(postGuid);
            return isRemoved;
        }

        public async Task<bool> RestorePostAsync(string postGuid)
        {
            var isRestored = await _adminstore.RestorePostAsync(postGuid);
            return isRestored;
        }

        public async Task<bool> DeactivateUserAsync(string userGuid)
        {
            var isDeactivated = await _adminstore.DeactivateUserAsync(userGuid);
            return isDeactivated;
        }

        public async Task<bool> ReactivateUserAsync(string userGuid)
        {
            var isReactivated = await _adminstore.ReactivateUserAsync(userGuid);
            return isReactivated;
        }
    }
}

using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;

namespace WriteSphere.Store.Abstraction
{
    public interface IAdminStore
    {
        Task <List<AdminUserDto>> GetAllUsersAsync();
        Task<List<AdminPostDto>> GetAllPostsAsync();
        Task<bool> RemovePostAsync(string postGuid);
        Task<bool> RestorePostAsync(string postGuid);
        Task<bool> DeactivateUserAsync(string userGuid);
        Task<bool> ReactivateUserAsync(string userGuid);
    }
}

using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;

namespace WriteSphere.Services.Abstraction
{
    public interface IPostService
    {

        Task CreatePostAsync(CreatePostRequestDto request, IFormFile? image);
        Task<List<RandomFeedPostDto>> GetRandomFeedAsync(
        string? userGuid,
        string? categoryGuid,
        string? contentTypeGuid,
        string? sortBy);
        Task<List<RandomFeedPostDto>> GetFollowingFeedAsync(
        string userGuid,
        string? categoryGuid,
        string? contentTypeGuid,
        string? sortBy,
        string? keyword = null);
        Task EditPostAsync(string postGuid, EditPostRequestDto request, IFormFile? image = null);
        Task UpdatePostStateAsync(string postGuid, UpdatePostStateRequestDto request);
        Task<List<RandomFeedPostDto>> SearchPostsAsync(string keyword, string? userGuid = null);
        Task<PostDetailDto?> GetPostByGuidAsync(string postGuid, string? userGuid);
        Task<List<CommentResponseDto>> GetCommentsByPostGuidAsync(string postGuid);





    }
}

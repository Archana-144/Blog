using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.Models;
using WriteSphere.Common.DTOs;


namespace WriteSphere.Store.Abstraction
{
    public interface IPostStore
    {
        Task CreatePostAsync(Post post, PostContent postContent);

        Task<List<RandomFeedPostDto>> GetRandomFeedAsync(string? userGuid, 
            string? categoryGuid, 
            string? contentTypeGuid,
            string? sortBy);
        Task<List<RandomFeedPostDto>> GetFollowingFeedAsync(string userGuid,
            string? categoryGuid,
            string? contentTypeGuid,
            string? sortBy,
            string? keyword = null);
        Task EditPostAsync(string postGuid, EditPostRequestDto request);
        Task UpdatePostStateAsync(string postGuid, UpdatePostStateRequestDto request);

        Task<List<RandomFeedPostDto>> SearchPostsAsync(string keyword, string? userGuid = null);
        Task<PostDetailDto?> GetPostByGuidAsync(string postGuid, string? userGuid);

        Task<List<CommentResponseDto>> GetCommentsByPostGuidAsync(string postGuid);

    }


}

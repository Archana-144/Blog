using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;
using WriteSphere.Common.Models;
using WriteSphere.Services.Abstraction;
using WriteSphere.Store.Abstraction;
using WriteSphere.Store.Implementation;


namespace WriteSphere.Services.Implementation
{
    public class PostService : IPostService
    {
        private readonly IPostStore _postStore;
        private readonly IImageService _imageService;
       
      
        public PostService(IPostStore postStore, IImageService imageService)
        {
            _postStore = postStore;
            _imageService = imageService;
        

        }
        public async Task<List<RandomFeedPostDto>> GetRandomFeedAsync(
      string? userGuid,
      string? categoryGuid,
      string? contentTypeGuid,
      string? sortBy)
        {
            return await _postStore.GetRandomFeedAsync(
                userGuid,
                categoryGuid,
                contentTypeGuid,
                sortBy);
        }
        public async Task<List<RandomFeedPostDto>> GetFollowingFeedAsync(
                 string userGuid,
                 string? categoryGuid,
                 string? contentTypeGuid,
                 string? sortBy,
                 string? keyword = null)
        {
            return await _postStore.GetFollowingFeedAsync(
                userGuid,
                categoryGuid,
                contentTypeGuid,
                sortBy,
                keyword);
        }
        public async Task CreatePostAsync(
    CreatePostRequestDto request,
    IFormFile? image)
        {
            string? imageUrl = null;

            if (image != null && image.Length > 0)
            {
                const long maxFileSize = 5 * 1024 * 1024;

                if (image.Length > maxFileSize)
                {
                    throw new InvalidOperationException(
                        "Image size must not exceed 5 MB.");
                }

                var allowedTypes = new[]
                {
            "image/jpeg",
            "image/png",
            "image/webp"
        };

                if (!allowedTypes.Contains(image.ContentType))
                {
                    throw new InvalidOperationException(
                        "Only JPG, PNG and WEBP images are allowed.");
                }

                imageUrl = await _imageService.UploadImageAsync(image);
            }

            var post = new Post
            {
                AuthorGuid = request.AuthorGuid,
                Title = request.Title,
                Subtitle = request.Subtitle,
                CategoryGuid = request.CategoryGuid,
                ContentTypeGuid = request.ContentTypeGuid
            };

            var postContent = new PostContent
            {
                Content = request.Content,
                ImageUrl = imageUrl,
                Visibility = request.Visibility,
                Status = request.Status
            };

            await _postStore.CreatePostAsync(post, postContent);
        }
        public async Task EditPostAsync(string postGuid, EditPostRequestDto request, IFormFile? image = null)
        {
            if (image != null && image.Length > 0)
            {
                request.ImageUrl = await _imageService.UploadImageAsync(image);
            }

            await _postStore.EditPostAsync(postGuid, request);
        }
        public async Task UpdatePostStateAsync(string postGuid,
    UpdatePostStateRequestDto request)
        {
            await _postStore.UpdatePostStateAsync(
                postGuid,
                request);
        }
        public async Task<List<RandomFeedPostDto>> SearchPostsAsync(
    string keyword,
    string? userGuid = null)
        {
                        return await _postStore.SearchPostsAsync(keyword, userGuid);
        }
        public async Task<PostDetailDto?> GetPostByGuidAsync(
    string postGuid,
    string? userGuid)
        {
            return await _postStore.GetPostByGuidAsync(
                postGuid,
                userGuid);
        }
        public async Task<List<CommentResponseDto>> GetCommentsByPostGuidAsync(
    string postGuid)
        {
            return await _postStore
                .GetCommentsByPostGuidAsync(postGuid);
        }
    
    }
}

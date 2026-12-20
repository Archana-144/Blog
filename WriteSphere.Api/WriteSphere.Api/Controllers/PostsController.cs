using Microsoft.AspNetCore.Mvc;
using WriteSphere.Common.DTOs;
using WriteSphere.Services.Abstraction;

    namespace WriteSphere.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PostsController:ControllerBase

    {
        private readonly IPostService _postService;

        public PostsController(IPostService postService)
        {
            _postService = postService;

        }

    [HttpPost("CreatePost")]
    public async Task<IActionResult> CreatePost([FromForm] CreatePostRequestDto request, IFormFile? image)

     {
            await _postService.CreatePostAsync(request, image);

            return Created("", new
            {
                message = "Post created successfully"
            });
        }

    [HttpGet("random-feed")]
    public async Task<IActionResult> GetRandomFeed(
        string? userGuid,
        string? categoryGuid,
        string? contentTypeGuid,
        string? sortBy)
        {
            var posts = await _postService.GetRandomFeedAsync(
                userGuid,
                categoryGuid,
                contentTypeGuid,
                sortBy);

            return Ok(posts);
        }
    [HttpGet("following-feed")]
    public async Task<IActionResult> GetFollowingFeed(string userGuid, string? categoryGuid, string? contentTypeGuid, string? sortBy, string? keyword)

        {
            var posts = await _postService.GetFollowingFeedAsync(userGuid, categoryGuid, contentTypeGuid, sortBy, keyword);

            return Ok(posts);
        }


    [HttpPut("{postGuid}")]
    public async Task<IActionResult> EditPost(string postGuid, [FromForm] EditPostRequestDto request, IFormFile? image)

        {
            await _postService.EditPostAsync(postGuid, request, image);

            return Ok(new
            {
                message = "Post updated successfully."
            });
        }

    [HttpPut("{postGuid}/state")]
    public async Task<IActionResult> UpdatePostState(string postGuid, UpdatePostStateRequestDto request)

        {
            await _postService.UpdatePostStateAsync(postGuid, request);

            return Ok(new
            {
                message = "Post state updated successfully."
            });
        }

    [HttpGet("search")]
    public async Task<IActionResult> SearchPosts([FromQuery] string keyword, [FromQuery] string? userGuid)

        {
            var posts = await _postService.SearchPostsAsync(keyword, userGuid);

            return Ok(posts);
        }

    [HttpGet("{postGuid}")]
    public async Task<IActionResult> GetPostByGuid(string postGuid, string? userGuid)

        {
            var post = await _postService.GetPostByGuidAsync(postGuid, userGuid);

            if (post == null)

            {
                return NotFound(new
                {
                    message = "Post not found."
                });
            }

            return Ok(post);
        }

    [HttpGet("{postGuid}/comments")]
    public async Task<IActionResult> GetComments(string postGuid)

        {
            var comments =
                await _postService
                    .GetCommentsByPostGuidAsync(postGuid);

            return Ok(comments);
        }

     

    }
}

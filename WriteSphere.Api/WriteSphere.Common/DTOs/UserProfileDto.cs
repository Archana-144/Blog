using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;
public class UserProfileDto
{
    public string UserGuid { get; set; }
    public string Name { get; set; }
    public string Email { get; set; }

    public int FollowersCount { get; set; }
    public int FollowingCount { get; set; }

    public List<RandomFeedPostDto> PublicPosts { get; set; }
        = new List<RandomFeedPostDto>();

    public List<RandomFeedPostDto> Drafts { get; set; }
        = new List<RandomFeedPostDto>();

    public List<RandomFeedPostDto> PrivatePosts { get; set; }
        = new List<RandomFeedPostDto>();

    public List<ProfileFollowUserDto> Followers { get; set; }
        = new List<ProfileFollowUserDto>();

    public List<ProfileFollowUserDto> Following { get; set; }
        = new List<ProfileFollowUserDto>();
    public List<RandomFeedPostDto> BookmarkedPosts { get; set; } = new();
}
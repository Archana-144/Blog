using System;
using System.Collections.Generic;
using System.Text;


using Microsoft.AspNetCore.Http;

namespace WriteSphere.Services.Abstraction
{
    public interface IImageService
    {
        Task<string> UploadImageAsync(IFormFile image);
    }
}

using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;

namespace WriteSphere.Services.Abstraction
{
   
    
    public interface IContentTypeService
    {
        Task<List<ContentTypeResponseDto>> GetContentTypesAsync();
        Task<bool> CreateContentTypeAsync(string contentTypeName);

    }
}

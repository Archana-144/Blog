using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;
namespace WriteSphere.Store.Abstraction
{
    public interface IContentTypeStore
    {
        Task<List<ContentTypeResponseDto>> GetContentTypesAsync();
        Task<bool> CreateContentTypeAsync(string contentTypeName);

    }
}

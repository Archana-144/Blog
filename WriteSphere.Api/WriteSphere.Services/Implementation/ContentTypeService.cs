using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;
using WriteSphere.Services.Abstraction;
using WriteSphere.Store.Abstraction;

namespace WriteSphere.Services.Implementation
{

    public class ContentTypeService : IContentTypeService
    {
        private readonly IContentTypeStore
            _contentTypeStore;

        public ContentTypeService(
            IContentTypeStore contentTypeStore)
        {
            _contentTypeStore = contentTypeStore;
        }

        public async Task<List<ContentTypeResponseDto>>
            GetContentTypesAsync()
        {
            return await _contentTypeStore
                .GetContentTypesAsync();
        }

        public async Task<bool> CreateContentTypeAsync(
            string contentTypeName)
        {
            return await _contentTypeStore
                .CreateContentTypeAsync(
                    contentTypeName);
        }
    }
}

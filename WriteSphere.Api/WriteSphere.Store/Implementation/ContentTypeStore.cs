using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using System.Text;
using WriteSphere.Common.DTOs;
using WriteSphere.Store.Abstraction;

namespace WriteSphere.Store.Implementation
{

    public class ContentTypeStore : BaseStore, IContentTypeStore
    {
        public ContentTypeStore(IConfiguration configuration) : base(configuration)
        {
        }

        public async Task<List<ContentTypeResponseDto>> GetContentTypesAsync()
        {
            var contentTypes = new List<ContentTypeResponseDto>();

            using var connection = await GetOpenConnectionAsync();

            using SqlCommand command = new SqlCommand("uspGetContentTypes", connection);
            command.CommandType = CommandType.StoredProcedure;

            using SqlDataReader reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                contentTypes.Add(new ContentTypeResponseDto
                {
                    ContentTypeGuid = reader["ContentTypeGuid"].ToString()!,
                    ContentTypeName = reader["ContentTypeName"].ToString()!
                });
            }

            return contentTypes;
        }

        public async Task<bool> CreateContentTypeAsync(string contentTypeName)
        {
            using var connection = await GetOpenConnectionAsync();

            using SqlCommand command = new SqlCommand("uspCreateContentType", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.AddWithValue("@ContentTypeName", contentTypeName);

            using SqlDataReader reader = await command.ExecuteReaderAsync();

            if (!await reader.ReadAsync())
            {
                return false;
            }

            return Convert.ToInt32(reader["Success"]) == 1;
        }
    }

}

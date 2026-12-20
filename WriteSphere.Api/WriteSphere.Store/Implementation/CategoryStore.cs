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

    public class CategoryStore : BaseStore, ICategoryStore
    {
        public CategoryStore(IConfiguration configuration) : base(configuration)
        {
        }

        public async Task<List<CategoryResponseDto>> GetCategoriesAsync()
        {
            var categories = new List<CategoryResponseDto>();

            using var connection = await GetOpenConnectionAsync();

            using SqlCommand command = new SqlCommand("uspGetCategories", connection);
            command.CommandType = CommandType.StoredProcedure;

            using SqlDataReader reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                categories.Add(new CategoryResponseDto
                {
                    CategoryGuid = reader["CategoryGuid"].ToString()!,
                    CategoryName = reader["CategoryName"].ToString()!
                });
            }

            return categories;
        }

        public async Task<bool> CreateCategoryAsync(string categoryName)
        {
            using var connection = await GetOpenConnectionAsync();

            using SqlCommand command = new SqlCommand("uspCreateCategory", connection);
            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.AddWithValue("@CategoryName", categoryName);

            using SqlDataReader reader = await command.ExecuteReaderAsync();

            if (!await reader.ReadAsync())
            {
                return false;
            }

            return Convert.ToInt32(reader["Success"]) == 1;
        }
    }
}

using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;

namespace WriteSphere.Services.Abstraction
{

    public interface ICategoryService
    {
        Task<List<CategoryResponseDto>> GetCategoriesAsync();
       Task<bool> CreateCategoryAsync(string categoryName);

    }
}

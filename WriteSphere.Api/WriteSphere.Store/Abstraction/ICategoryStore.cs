using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;

namespace WriteSphere.Store.Abstraction
{
    public interface ICategoryStore
    {
        Task<List<CategoryResponseDto>> GetCategoriesAsync();
       Task<bool> CreateCategoryAsync(string categoryName);

    }
}

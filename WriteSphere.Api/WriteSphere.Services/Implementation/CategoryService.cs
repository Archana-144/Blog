using System;
using System.Collections.Generic;
using System.Text;
using WriteSphere.Common.DTOs;
using WriteSphere.Services.Abstraction;
using WriteSphere.Store.Abstraction;
namespace WriteSphere.Services.Implementation
{

    public class CategoryService : ICategoryService
    {
        private readonly ICategoryStore _categoryStore;

        public CategoryService(
            ICategoryStore categoryStore)
        {
            _categoryStore = categoryStore;
        }

        public async Task<List<CategoryResponseDto>>
            GetCategoriesAsync()
        {
            return await _categoryStore
                .GetCategoriesAsync();
        }

        public async Task<bool> CreateCategoryAsync(
            string categoryName)
        {
            return await _categoryStore
                .CreateCategoryAsync(categoryName);
        }
    }
}

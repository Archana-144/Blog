using Microsoft.AspNetCore.Mvc;
using WriteSphere.Common.DTOs;
using WriteSphere.Services.Abstraction;
namespace WriteSphere.Api.Controllers
{
    [ApiController]
    [Route("api/Categories")]
    public class CategoryController : ControllerBase
    {
        private readonly ICategoryService _categoryService;

        public CategoryController(
            ICategoryService categoryService)
        {
            _categoryService = categoryService;
        }

        [HttpGet]
        public async Task<IActionResult> GetCategories()
        {
            var categories =
                await _categoryService
                    .GetCategoriesAsync();

            return Ok(categories);
        }

        [HttpPost]
        public async Task<IActionResult> CreateCategory(
            CreateCategoryRequestDto request)
        {
            if (string.IsNullOrWhiteSpace(
                request.CategoryName))
            {
                return BadRequest(new
                {
                    message = "Category name is required."
                });
            }

            var created =
                await _categoryService
                    .CreateCategoryAsync(
                        request.CategoryName.Trim());

            if (!created)
            {
                return Conflict(new
                {
                    message = "Category already exists."
                });
            }

            return Ok(new
            {
                message =
                    "Category created successfully."
            });
        }
    }
}

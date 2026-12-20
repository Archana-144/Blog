using Microsoft.AspNetCore.Mvc;
using WriteSphere.Common.DTOs;
using WriteSphere.Services.Abstraction;

namespace WriteSphere.Api.Controllers
{
    [ApiController]
    [Route("api/ContentTypes")]
    public class ContentTypeController : ControllerBase
    {
        private readonly IContentTypeService
            _contentTypeService;

        public ContentTypeController(
            IContentTypeService contentTypeService)
        {
            _contentTypeService =
                contentTypeService;
        }

        [HttpGet]
        public async Task<IActionResult>
            GetContentTypes()
        {
            var contentTypes =
                await _contentTypeService
                    .GetContentTypesAsync();

            return Ok(contentTypes);
        }

        [HttpPost]
        public async Task<IActionResult>
            CreateContentType(
                CreateContentTypeRequestDto request)
        {
            if (string.IsNullOrWhiteSpace(
                request.ContentTypeName))
            {
                return BadRequest(new
                {
                    message =
                        "Content type name is required."
                });
            }

            var created =
                await _contentTypeService
                    .CreateContentTypeAsync(
                        request.ContentTypeName.Trim());

            if (!created)
            {
                return Conflict(new
                {
                    message =
                        "Content type already exists."
                });
            }

            return Ok(new
            {
                message =
                    "Content type created successfully."
            });
        }
    }
}

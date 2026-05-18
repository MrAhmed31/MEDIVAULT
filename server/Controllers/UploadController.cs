using Microsoft.AspNetCore.Mvc;

namespace server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UploadController
        : ControllerBase
    {
        private readonly IWebHostEnvironment
            _environment;

        public UploadController(
            IWebHostEnvironment environment)
        {
            _environment =
                environment;
        }

        [HttpPost]
        public async Task<IActionResult>
            UploadFile(IFormFile file)
        {
            try
            {
                if (file == null ||
                    file.Length == 0)
                {
                    return BadRequest(
                        new
                        {
                            message =
                                "No file selected"
                        });
                }

                long maxFileSize =
                    5 * 1024 * 1024;

                if (file.Length >
                    maxFileSize)
                {
                    return BadRequest(
                        new
                        {
                            message =
                                "File size exceeds 5MB"
                        });
                }

                var allowedExtensions =
                    new[]
                    {
                        ".pdf",
                        ".jpg",
                        ".jpeg",
                        ".png",
                        ".docx"
                    };

                var extension =
                    Path.GetExtension(
                        file.FileName
                    ).ToLower();

                if (!allowedExtensions
                    .Contains(extension))
                {
                    return BadRequest(
                        new
                        {
                            message =
                                "Invalid file type"
                        });
                }

              var rootPath =
    _environment.WebRootPath;

if (string.IsNullOrEmpty(rootPath))
{
    rootPath =
        Path.Combine(
            Directory.GetCurrentDirectory(),
            "wwwroot"
        );
}

var uploadsFolder =
    Path.Combine(
        rootPath,
        "uploads"
    );

if (!Directory.Exists(uploadsFolder))
{
    Directory.CreateDirectory(
        uploadsFolder
    );
}

                if (!Directory.Exists(
                    uploadsFolder))
                {
                    Directory.CreateDirectory(
                        uploadsFolder
                    );
                }

                var uniqueFileName =
                    Guid.NewGuid()
                    .ToString()
                    + extension;

                var filePath =
                    Path.Combine(
                        uploadsFolder,
                        uniqueFileName
                    );

                using (
                    var stream =
                        new FileStream(
                            filePath,
                            FileMode.Create
                        )
                )
                {
                    await file.CopyToAsync(
                        stream
                    );
                }

                var fileUrl =
                    $"{Request.Scheme}://{Request.Host}/uploads/{uniqueFileName}";

                return Ok(new
                {
                    fileUrl
                });
            }
            catch (Exception ex)
            {
                return StatusCode(
                    500,
                    new
                    {
                        message =
                            ex.Message
                    });
            }
        }
    }
}
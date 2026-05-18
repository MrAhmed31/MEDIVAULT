using Microsoft.AspNetCore.Mvc;
using server.Data;

namespace server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GuestAccessController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public GuestAccessController(
            ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var data = _context.GuestAccesses
                .OrderByDescending(x => x.AccessTime)
                .ToList();

            return Ok(data);
        }
    }
}
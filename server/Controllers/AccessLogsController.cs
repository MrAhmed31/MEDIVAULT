using Microsoft.AspNetCore.Mvc;
using server.Data;

namespace server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AccessLogsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public AccessLogsController(
            ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet("{cnic}")]
        public IActionResult GetLogs(string cnic)
        {
            var user = _context.Users
                .FirstOrDefault(x =>
                    x.CNIC == cnic);

            if (user == null)
            {
                return BadRequest(
                    "Patient not found"
                );
            }

            var logs = _context.AccessLogs
                .Where(x =>
                    x.PatientId == user.Id)
                .OrderByDescending(x =>
                    x.AccessTime)
                .Select(x => new
                {
                    x.DoctorName,
                    x.HospitalName,
                    x.Specialization,
                    x.AccessTime
                })
                .ToList();

            return Ok(logs);
        }
    }
}
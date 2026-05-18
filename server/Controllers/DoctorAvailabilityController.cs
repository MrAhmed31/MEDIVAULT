using Microsoft.AspNetCore.Mvc;
using server.Data;

namespace server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DoctorAvailabilityController
        : ControllerBase
    {
        private readonly ApplicationDbContext
            _context;

        public DoctorAvailabilityController(
            ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpPut("{doctorId}")]
        public IActionResult UpdateAvailability(
            int doctorId,
            [FromBody]
            DoctorAvailabilityDto dto)
        {
            var doctor =
                _context.Users
                .FirstOrDefault(x =>
                    x.Id == doctorId);

            if (doctor == null)
            {
                return NotFound(new
                {
                    message =
                        "Doctor not found"
                });
            }

            doctor.AvailableFrom =
                TimeSpan.Parse(
                    dto.AvailableFrom
                );

            doctor.AvailableTo =
                TimeSpan.Parse(
                    dto.AvailableTo
                );

            doctor.AvailableDays =
                dto.AvailableDays;

            _context.SaveChanges();

            return Ok(new
            {
                message =
                    "Availability updated"
            });
        }

        [HttpGet("{doctorId}")]
        public IActionResult GetAvailability(
            int doctorId)
        {
            var doctor =
                _context.Users
                .FirstOrDefault(x =>
                    x.Id == doctorId);

            if (doctor == null)
            {
                return NotFound(new
                {
                    message =
                        "Doctor not found"
                });
            }

            return Ok(new
            {
                availableFrom =
                    doctor.AvailableFrom,

                availableTo =
                    doctor.AvailableTo,

                availableDays =
                    doctor.AvailableDays
            });
        }
    }

    public class DoctorAvailabilityDto
    {
        public string AvailableFrom
        {
            get;
            set;
        }

        public string AvailableTo
        {
            get;
            set;
        }

        public string AvailableDays
        {
            get;
            set;
        }
    }
}
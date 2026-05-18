using Microsoft.AspNetCore.Mvc;
using server.Data;

namespace server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AdminController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public AdminController(
            ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet("dashboard-stats")]
        public IActionResult GetDashboardStats()
        {
            var totalUsers =
                _context.Users.Count();

            var totalPatients =
                _context.Users.Count(x =>
                    x.Role == "Patient");

            var totalDoctors =
                _context.Users.Count(x =>
                    x.Role == "Doctor");

            var verifiedDoctors =
                _context.Users.Count(x =>
                    x.Role == "Doctor"
                    && x.IsVerified);

            var pendingDoctors =
                _context.Users.Count(x =>
                    x.Role == "Doctor"
                    && !x.IsVerified);

            var totalAppointments =
                _context.Appointments.Count();

            var pendingAppointments =
                _context.Appointments.Count(x =>
                    x.Status == "Pending");

            var approvedAppointments =
                _context.Appointments.Count(x =>
                    x.Status == "Approved");

            var cancelledAppointments =
                _context.Appointments.Count(x =>
                    x.Status == "Cancelled");

            var totalRecords =
                _context.MedicalRecords.Count();

            return Ok(new
            {
                totalUsers,

                totalPatients,

                totalDoctors,

                verifiedDoctors,

                pendingDoctors,

                totalAppointments,

                pendingAppointments,

                approvedAppointments,

                cancelledAppointments,

                totalRecords
            });
        }

        [HttpGet("pending-doctors")]
        public IActionResult GetPendingDoctors()
        {
            var doctors = _context.Users
                .Where(x =>
                    x.Role == "Doctor" &&
                    x.IsVerified == false)
                .Select(x => new
                {
                    x.Id,

                    x.FullName,

                    x.Email,

                    x.CNIC,

                    x.HospitalName,

                    x.Specialization,

                    x.LicenseNumber
                })
                .ToList();

            return Ok(doctors);
        }

        [HttpPost("verify-doctor/{id}")]
        public IActionResult VerifyDoctor(
            int id)
        {
            var doctor = _context.Users
                .FirstOrDefault(x =>
                    x.Id == id &&
                    x.Role == "Doctor");

            if (doctor == null)
            {
                return NotFound(new
                {
                    message =
                        "Doctor not found"
                });
            }

            doctor.IsVerified = true;

            _context.SaveChanges();

            return Ok(new
            {
                message =
                    "Doctor verified successfully"
            });
        }

        [HttpDelete("delete-user/{id}")]
        public IActionResult DeleteUser(
            int id)
        {
            var user = _context.Users
                .FirstOrDefault(x =>
                    x.Id == id);

            if (user == null)
            {
                return NotFound(new
                {
                    message =
                        "User not found"
                });
            }

            _context.Users.Remove(user);

            _context.SaveChanges();

            return Ok(new
            {
                message =
                    "User deleted successfully"
            });
        }

        [HttpGet("all-users")]
        public IActionResult GetAllUsers()
        {
            var users = _context.Users
                .Select(x => new
                {
                    x.Id,

                    x.FullName,

                    x.Email,

                    x.CNIC,

                    x.Role,

                    x.IsVerified,

                    x.HospitalName,

                    x.Specialization
                })
                .ToList();

            return Ok(users);
        }

        [HttpGet("all-appointments")]
public IActionResult GetAllAppointments()
{
    var appointments =
        _context.Appointments
        .OrderByDescending(x =>
            x.Id)
        .ToList();

    return Ok(appointments);
}
    }
}
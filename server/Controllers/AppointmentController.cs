using Microsoft.AspNetCore.Mvc;
using server.Data;
using server.Models;
using server.Services;
using server.Helpers;

namespace server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AppointmentController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        private readonly EmailService _emailService;

        public AppointmentController(
            ApplicationDbContext context,
            EmailService emailService)
        {
            _context = context;

            _emailService =
                emailService;
        }

        [HttpGet("verified-doctors")]
        public IActionResult GetVerifiedDoctors()
        {
            var doctors = _context.Users
                .Where(x =>
                    x.Role == "Doctor" &&
                    x.IsVerified == true)
                .Select(x => new
                {
                    x.Id,

                    x.FullName,

                    x.Specialization,

                    x.HospitalName,

                    x.AvailableFrom,

                    x.AvailableTo,

                    x.AvailableDays
                })
                .ToList();

            return Ok(doctors);
        }

        [HttpPost("book")]
        public IActionResult BookAppointment(
            Appointment appointment)
        {
            var doctor =
                _context.Users
                .FirstOrDefault(x =>
                    x.Id ==
                    appointment.DoctorId);

            if (doctor == null)
            {
                return NotFound(new
                {
                    message =
                        "Doctor not found"
                });
            }

            if (
                doctor.AvailableFrom ==
                null ||

                doctor.AvailableTo ==
                null
            )
            {
                return BadRequest(new
                {
                    message =
                        "Doctor availability not set"
                });
            }

            appointment.AppointmentDate =
                DateTime.SpecifyKind(
                    appointment.AppointmentDate,
                    DateTimeKind.Utc
                );

            var appointmentTime =
                appointment
                .AppointmentDate
                .TimeOfDay;

            if (
                appointmentTime <
                doctor.AvailableFrom ||

                appointmentTime >
                doctor.AvailableTo
            )
            {
                return BadRequest(new
                {
                    message =
                        "Selected time is outside doctor availability"
                });
            }

            appointment.Status =
                "Pending";

            _context.Appointments
                .Add(appointment);

            _context.SaveChanges();

            var doctorNotification =
                new Notification
                {
                    UserId =
                        appointment.DoctorId,

                    Message =
                        "New appointment request received."
                };

            _context.Notifications
                .Add(doctorNotification);

            _context.SaveChanges();

            return Ok(new
            {
                message =
                    "Appointment booked successfully"
            });
        }

        [HttpGet("doctor/{doctorId}")]
        public IActionResult GetDoctorAppointments(
            int doctorId)
        {
            var appointments =
                _context.Appointments
                .Where(x =>
                    x.DoctorId == doctorId)
                .OrderBy(x =>
                    x.AppointmentDate)
                .Select(x => new
                {
                    x.Id,

                    x.PatientId,

                    PatientName =
                        _context.Users
                        .Where(u =>
                            u.Id == x.PatientId)
                        .Select(u =>
                            u.FullName)
                        .FirstOrDefault(),

                    x.Reason,

                    x.AppointmentDate,

                    x.Status,

                    x.AssignedTime
                })
                .ToList();

            return Ok(appointments);
        }

        [HttpPut("approve/{id}")]
        public IActionResult ApproveAppointment(
            int id,
            [FromBody] ApproveAppointmentDto dto)
        {
            var appointment =
                _context.Appointments
                .FirstOrDefault(x =>
                    x.Id == id);

            if (appointment == null)
            {
                return NotFound(new
                {
                    message =
                        "Appointment not found"
                });
            }

            appointment.Status =
                "Approved";

            appointment.AssignedTime =
                DateTime.SpecifyKind(
                    dto.AssignedTime,
                    DateTimeKind.Utc
                );

            _context.SaveChanges();

            var patientNotification =
                new Notification
                {
                    UserId =
                        appointment.PatientId,

                    Message =
                        "Your appointment was approved."
                };

            _context.Notifications
                .Add(patientNotification);

            _context.SaveChanges();

            var patientUser =
                _context.Users
                .FirstOrDefault(x =>
                    x.Id ==
                    appointment.PatientId);

            if (patientUser != null)
            {
                _emailService
                    .SendGeneralEmail(
                        patientUser.Email,

                        "Appointment Approved",

                        $"Your appointment has been approved.\nMeeting Time: {appointment.AssignedTime}"
                    );
            }

            return Ok(new
            {
                message =
                    "Appointment approved"
            });
        }

        [HttpPut("reject/{id}")]
        public IActionResult RejectAppointment(
            int id)
        {
            var appointment =
                _context.Appointments
                .FirstOrDefault(x =>
                    x.Id == id);

            if (appointment == null)
            {
                return NotFound(new
                {
                    message =
                        "Appointment not found"
                });
            }

            appointment.Status =
                "Rejected";

            _context.SaveChanges();

            var patientNotification =
                new Notification
                {
                    UserId =
                        appointment.PatientId,

                    Message =
                        "Your appointment was rejected."
                };

            _context.Notifications
                .Add(patientNotification);

            _context.SaveChanges();

            var patientUser =
                _context.Users
                .FirstOrDefault(x =>
                    x.Id ==
                    appointment.PatientId);

            if (patientUser != null)
            {
                _emailService
                    .SendGeneralEmail(
                        patientUser.Email,

                        "Appointment Rejected",

                        "Your appointment request has been rejected."
                    );
            }

            return Ok(new
            {
                message =
                    "Appointment rejected"
            });
        }
    }

    public class ApproveAppointmentDto
    {
        public DateTime AssignedTime
        {
            get;
            set;
        }
    }
}
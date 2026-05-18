using Microsoft.AspNetCore.Mvc;
using server.Data;
using server.Models;
using server.Helpers;

namespace server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PatientAppointmentsController
        : ControllerBase
    {
        private readonly ApplicationDbContext
            _context;

        public PatientAppointmentsController(
            ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet("{patientId}")]
        public IActionResult GetAppointments(
            int patientId)
        {
            var appointments =
                _context.Appointments
                .Where(x =>
                    x.PatientId ==
                    patientId)
                .OrderByDescending(x =>
                    x.AppointmentDate)
                .Select(x => new
                {
                    x.Id,

                    DoctorName =
                        _context.Users
                        .Where(u =>
                            u.Id ==
                            x.DoctorId)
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

        [HttpPut("cancel/{appointmentId}")]
        public IActionResult CancelAppointment(
            int appointmentId)
        {
            var appointment =
                _context.Appointments
                .FirstOrDefault(x =>
                    x.Id ==
                    appointmentId);

            if (appointment == null)
            {
                return NotFound(new
                {
                    message =
                        "Appointment not found"
                });
            }

            appointment.Status =
                "Cancelled By Patient";

            _context.SaveChanges();

            var doctorNotification =
                new Notification
                {
                    UserId =
                        appointment.DoctorId,

                    Message =
                        "A patient cancelled an appointment."
                };

            _context.Notifications
                .Add(doctorNotification);

            _context.SaveChanges();

            return Ok(new
            {
                message =
                    "Appointment cancelled"
            });
        }
    }
}
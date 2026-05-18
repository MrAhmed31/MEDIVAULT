using server.Services;
using Microsoft.AspNetCore.Mvc;
using server.Data;
using server.DTOs;
using server.Models;
using System.Text.RegularExpressions;

namespace server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        private readonly EmailService _emailService;

        public AuthController(
            ApplicationDbContext context,
            EmailService emailService)
        {
            _context = context;

            _emailService = emailService;
        }

        [HttpPost("register")]
        public IActionResult Register(RegisterDto dto)
        {
            if (!Regex.IsMatch(
                dto.CNIC,
                @"^\d{5}-\d{7}-\d{1}$"))
            {
                return BadRequest(new
                {
                    message =
                        "CNIC must be in format 17XXX-XXXXXXX-X"
                });
            }

            var userExists = _context.Users.Any(x =>
                x.Email == dto.Email ||
                x.CNIC == dto.CNIC);

            if (userExists)
            {
                return BadRequest(new
                {
                    message = "User already exists"
                });
            }

            var user = new User
            {
                FullName = dto.FullName,

                Email = dto.Email,

                CNIC = dto.CNIC,

                Password = BCrypt.Net.BCrypt
                    .HashPassword(dto.Password),

                Role = dto.Role,

                HospitalName =
                    dto.HospitalName,

                Specialization =
                    dto.Specialization,

                LicenseNumber =
                    dto.LicenseNumber,

                IsVerified = false
            };

            _context.Users.Add(user);

            _context.SaveChanges();

            return Ok(new
            {
                message =
                    "User registered successfully"
            });
        }

        [HttpPost("doctor-login")]
        public IActionResult DoctorLogin(
            DoctorLoginDto dto)
        {
            if (!Regex.IsMatch(
                dto.CNIC,
                @"^\d{5}-\d{7}-\d{1}$"))
            {
                return BadRequest(new
                {
                    message =
                        "Invalid CNIC format"
                });
            }

            var doctor = _context.Users
                .FirstOrDefault(x =>
                    x.CNIC == dto.CNIC &&
                    x.Role == "Doctor");

            if (doctor == null)
            {
                return BadRequest(new
                {
                    message = "Doctor not found"
                });
            }

            bool passwordValid =
                BCrypt.Net.BCrypt.Verify(
                    dto.Password,
                    doctor.Password
                );

            if (!passwordValid)
            {
                return BadRequest(new
                {
                    message = "Invalid password"
                });
            }

            return Ok(new
            {
                message = "Doctor login successful",

                doctor = new
                {
                    id = doctor.Id,

                    fullName =
                        doctor.FullName,

                    email =
                        doctor.Email,

                    cnic =
                        doctor.CNIC,

                    hospitalName =
                        doctor.HospitalName,

                    specialization =
                        doctor.Specialization,

                    licenseNumber =
                        doctor.LicenseNumber,

                    isVerified =
                        doctor.IsVerified
                }
            });
        }

        [HttpPost("login")]
        public IActionResult Login(LoginDto dto)
        {
            if (!Regex.IsMatch(
                dto.CNIC,
                @"^\d{5}-\d{7}-\d{1}$"))
            {
                return BadRequest(new
                {
                    message =
                        "Invalid CNIC format"
                });
            }

            var user = _context.Users
                .FirstOrDefault(x =>
                    x.CNIC == dto.CNIC);

            if (user == null)
            {
                return BadRequest(new
                {
                    message = "User not found"
                });
            }

            var otp = new Random()
                .Next(100000, 999999)
                .ToString();

            user.OTP = otp;

            user.OTPExpiry =
                DateTime.UtcNow.AddMinutes(5);

            _context.SaveChanges();

            _emailService.SendOtpEmail(
                user.Email,
                otp
            );

            return Ok(new
            {
                message = "OTP sent to email"
            });
        }

        [HttpPost("verify-otp")]
        public IActionResult VerifyOtp(
            VerifyOtpDto dto)
        {
            if (!Regex.IsMatch(
                dto.CNIC,
                @"^\d{5}-\d{7}-\d{1}$"))
            {
                return BadRequest(new
                {
                    message =
                        "Invalid CNIC format"
                });
            }

            var user = _context.Users
                .FirstOrDefault(x =>
                    x.CNIC == dto.CNIC);

            if (user == null)
            {
                return BadRequest(new
                {
                    message = "User not found"
                });
            }

            if (user.OTP != dto.OTP)
            {
                return BadRequest(new
                {
                    message = "Invalid OTP"
                });
            }

            if (user.OTPExpiry <
                DateTime.UtcNow)
            {
                return BadRequest(new
                {
                    message = "OTP expired"
                });
            }

            var token =
                Guid.NewGuid().ToString();

            var session =
                new AccessSession
                {
                    UserId = user.Id,

                    Token = token,

                    ExpiryTime =
                        DateTime.UtcNow
                        .AddHours(1)
                };

            _context.AccessSessions
                .Add(session);

            _context.SaveChanges();

            return Ok(new
            {
                message = "Login successful",

                accessToken = token,

                user = new
                {
                    id = user.Id,

                    fullName =
                        user.FullName,

                    email =
                        user.Email,

                    cnic =
                        user.CNIC,

                    role =
                        user.Role,

                    hospitalName =
                        user.HospitalName,

                    specialization =
                        user.Specialization,

                    licenseNumber =
                        user.LicenseNumber
                }
            });
        }

        [HttpPost("verify-access")]
        public IActionResult VerifyAccess(
            VerifyAccessDto dto)
        {
            if (!Regex.IsMatch(
                dto.CNIC,
                @"^\d{5}-\d{7}-\d{1}$"))
            {
                return BadRequest(new
                {
                    message =
                        "Invalid CNIC format"
                });
            }

            var user = _context.Users
                .FirstOrDefault(x =>
                    x.CNIC == dto.CNIC);

            if (user == null)
            {
                return BadRequest(new
                {
                    message = "User not found"
                });
            }

            if (user.OTP != dto.OTP)
            {
                return BadRequest(new
                {
                    message = "Invalid OTP"
                });
            }

            if (user.OTPExpiry <
                DateTime.UtcNow)
            {
                return BadRequest(new
                {
                    message = "OTP expired"
                });
            }

            var token =
                Guid.NewGuid().ToString();

            var session =
                new AccessSession
                {
                    UserId = user.Id,

                    Token = token,

                    ExpiryTime =
                        DateTime.UtcNow
                        .AddHours(1)
                };

            _context.AccessSessions
                .Add(session);

            var log = new AccessLog
            {
                DoctorName =
                    dto.DoctorName,

                HospitalName =
                    dto.HospitalName,

                Specialization =
                    dto.Specialization,

                PatientId =
                    user.Id,

                AccessTime =
                    DateTime.UtcNow
            };

            _context.AccessLogs
    .Add(log);

var patient = _context.Users
    .FirstOrDefault(x =>
        x.CNIC == dto.CNIC);

var guestAccess =
    new GuestAccess
{
    DoctorName =
        dto.DoctorName,

    HospitalName =
        dto.HospitalName,

    Specialization =
        dto.Specialization,

    PatientCNIC =
        dto.CNIC,

    PatientName =
        patient.FullName,

    AccessTime =
        DateTime.UtcNow
};

_context.GuestAccesses
    .Add(guestAccess);

_context.SaveChanges();

return Ok(new
            {
                message = "Access granted",

                accessToken = token,

                expiresIn = "1 hour",

                user = new
                {
                    id = user.Id,

                    fullName =
                        user.FullName,

                    email =
                        user.Email,

                    cnic =
                        user.CNIC,

                    role =
                        user.Role,

                    hospitalName =
                        user.HospitalName,

                    specialization =
                        user.Specialization,

                    licenseNumber =
                        user.LicenseNumber
                }
            });
        }

        

        [HttpDelete("terminate-sessions/{cnic}")]
        public IActionResult TerminateSessions(
            string cnic)
        {
            if (!Regex.IsMatch(
                cnic,
                @"^\d{5}-\d{7}-\d{1}$"))
            {
                return BadRequest(new
                {
                    message =
                        "Invalid CNIC format"
                });
            }

            var user = _context.Users
                .FirstOrDefault(x =>
                    x.CNIC == cnic);

            if (user == null)
            {
                return BadRequest(new
                {
                    message = "User not found"
                });
            }

            var sessions =
                _context.AccessSessions
                .Where(x =>
                    x.UserId == user.Id)
                .ToList();

            _context.AccessSessions
                .RemoveRange(sessions);

            _context.SaveChanges();

            return Ok(new
            {
                message =
                    "All active sessions terminated"
            });
        }
    }
}
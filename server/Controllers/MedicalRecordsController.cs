using Microsoft.AspNetCore.Mvc;
using server.Data;
using server.DTOs;
using server.Models;
using server.Helpers;

namespace server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MedicalRecordsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public MedicalRecordsController(
            ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public IActionResult Create(
            CreateMedicalRecordDto dto)
        {
            var user = _context.Users
                .FirstOrDefault(x =>
                    x.CNIC == dto.CNIC);

            if (user == null)
            {
                return BadRequest(new
                {
                    message = "Patient not found"
                });
            }

            var record = new MedicalRecord
            {
                UserId = _context.Users
    .First(x => x.CNIC == dto.CNIC)
    .Id,

                Diagnosis = dto.Diagnosis,

                Prescription = dto.Prescription,

                FileUrl = dto.FileUrl,

                CreatedAt = DateTime.UtcNow,

                UploadedBy =
                    dto.UploadedBy,

                UploadedRole =
                    dto.UploadedRole
            };

            _context.MedicalRecords
                .Add(record);

            _context.SaveChanges();

            return Ok(new
            {
                message =
                    "Medical record created"
            });
        }

        [HttpGet("{cnic}")]
public IActionResult GetByCnic(
    string cnic,
    [FromHeader(Name = "Access-Token")]
    string token)
{
    var user = _context.Users
        .FirstOrDefault(x =>
            x.CNIC == cnic);

    if (user == null)
    {
        return BadRequest(new
        {
            message = "Patient not found"
        });
    }

    // Skip token check for guest access

    if (!string.IsNullOrEmpty(token))
    {
        var session =
            _context.AccessSessions
            .FirstOrDefault(x =>
                x.UserId == user.Id &&
                x.Token == token);

        if (session == null)
        {
            return Unauthorized(new
            {
                message =
                    "Invalid access token"
            });
        }

        if (session.ExpiryTime <
            DateTime.UtcNow)
        {
            return Unauthorized(new
            {
                message =
                    "Access expired"
            });
        }
    }

   var records =
    _context.MedicalRecords
    .Where(x =>
        x.UserId == user.Id
        ||
        _context.Users
            .Any(u =>
                u.Id == x.UserId &&
                u.CNIC == cnic))
    .OrderByDescending(x =>
        x.CreatedAt)
    .ToList();

    Console.WriteLine(
    "Patient ID: " + user.Id
);

Console.WriteLine(
    "Records Count: " + records.Count
);

    return Ok(records);
}

[HttpGet("guest/{cnic}")]
public IActionResult GetGuestRecords(string cnic)
{
    var user = _context.Users
        .FirstOrDefault(x =>
            x.CNIC == cnic);

    if (user == null)
    {
        return BadRequest(new
        {
            message = "Patient not found"
        });
    }

    var records = _context.MedicalRecords
        .Where(x =>
            x.UserId == user.Id)
        .OrderByDescending(x =>
            x.CreatedAt)
        .ToList();

    return Ok(records);
}

        [HttpDelete("{id}")]
        public IActionResult DeleteRecord(
            int id)
        {
            var record =
                _context.MedicalRecords
                .FirstOrDefault(x =>
                    x.Id == id);

            if (record == null)
            {
                return NotFound(new
                {
                    message =
                        "Record not found"
                });
            }

            _context.MedicalRecords
                .Remove(record);

            _context.SaveChanges();

            return Ok(new
            {
                message =
                    "Record deleted successfully"
            });
        }
    }
}
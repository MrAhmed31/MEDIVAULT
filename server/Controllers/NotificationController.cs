using Microsoft.AspNetCore.Mvc;
using server.Data;

namespace server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NotificationController
        : ControllerBase
    {
        private readonly ApplicationDbContext
            _context;

        public NotificationController(
            ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet("{userId}")]
        public IActionResult GetNotifications(
            int userId)
        {
            var notifications =
                _context.Notifications
                .Where(x =>
                    x.UserId ==
                    userId)
                .OrderByDescending(x =>
                    x.CreatedAt)
                .ToList();

            return Ok(notifications);
        }

        [HttpPut("mark-read/{id}")]
        public IActionResult MarkAsRead(
            int id)
        {
            var notification =
                _context.Notifications
                .FirstOrDefault(x =>
                    x.Id == id);

            if (notification == null)
            {
                return NotFound();
            }

            notification.IsRead = true;

            _context.SaveChanges();

            return Ok(new
            {
                message =
                    "Notification marked as read"
            });
        }
    }
}
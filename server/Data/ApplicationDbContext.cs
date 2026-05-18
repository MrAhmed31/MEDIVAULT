using Microsoft.EntityFrameworkCore;
using server.Models;

namespace server.Data
{
    public class ApplicationDbContext
        : DbContext
    {
        public ApplicationDbContext(
            DbContextOptions<ApplicationDbContext>
            options)
            : base(options)
        {
        }

        public DbSet<User>
            Users
        {
            get;
            set;
        }

        public DbSet<MedicalRecord>
            MedicalRecords
        {
            get;
            set;
        }

        public DbSet<AccessLog>
            AccessLogs
        {
            get;
            set;
        }

        public DbSet<AccessSession>
            AccessSessions
        {
            get;
            set;
        }

        public DbSet<Appointment>
            Appointments
        {
            get;
            set;
        }

        public DbSet<Notification>
            Notifications
        {
            get;
            set;
        }

        public DbSet<GuestAccess> 
        GuestAccesses 
        {
             get; set;
         }
    }
}
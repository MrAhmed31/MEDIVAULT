namespace server.Models
{
    public class User
    {
        public int Id
        {
            get;
            set;
        }

        public string FullName
        {
            get;
            set;
        }

        public string Email
        {
            get;
            set;
        }

        public string CNIC
        {
            get;
            set;
        }

        public string Password
        {
            get;
            set;
        }

        public string Role
        {
            get;
            set;
        }

        public string? OTP
        {
            get;
            set;
        }

        public DateTime? OTPExpiry
        {
            get;
            set;
        }

        public string? HospitalName
        {
            get;
            set;
        }

        public string? Specialization
        {
            get;
            set;
        }

        public string? LicenseNumber
        {
            get;
            set;
        }

        public bool IsVerified
        {
            get;
            set;
        }

        public TimeSpan? AvailableFrom
        {
            get;
            set;
        }

        public TimeSpan? AvailableTo
        {
            get;
            set;
        }
        public string? AvailableDays
{
    get;
    set;
}
    }
}
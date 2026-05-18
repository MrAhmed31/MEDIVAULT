namespace server.DTOs
{
    public class RegisterDto
    {
        public string FullName { get; set; }

        public string Email { get; set; }

        public string CNIC { get; set; }

        public string Password { get; set; }

        public string Role { get; set; }

        public string? HospitalName { get; set; }

        public string? Specialization { get; set; }

        public string? LicenseNumber { get; set; }
    }
}
namespace server.DTOs
{
    public class VerifyAccessDto
    {
        public string CNIC { get; set; }

        public string OTP { get; set; }

        public string DoctorName { get; set; }

        public string HospitalName { get; set; }

        public string Specialization { get; set; }
    }
}
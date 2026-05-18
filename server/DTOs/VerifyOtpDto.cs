namespace server.DTOs
{
    public class VerifyOtpDto
    {
        public string CNIC { get; set; } = string.Empty;

        public string OTP { get; set; } = string.Empty;
    }
}
using MailKit.Net.Smtp;
using MimeKit;

namespace server.Services
{
    public class EmailService
    {
        private readonly IConfiguration _config;

        public EmailService(
            IConfiguration config)
        {
            _config = config;
        }

        public void SendOtpEmail(
            string toEmail,
            string otp)
        {
            var email =
                new MimeMessage();

            email.From.Add(
                MailboxAddress.Parse(
                    _config["EmailSettings:Email"]
                )
            );

            email.To.Add(
                MailboxAddress.Parse(
                    toEmail
                )
            );

            email.Subject =
                "MediVault OTP Verification";

            email.Body =
                new TextPart("plain")
                {
                    Text =
                        $"Your MediVault OTP is: {otp}"
                };

            using var smtp =
                new SmtpClient();

            smtp.Connect(
                "smtp.gmail.com",
                587,
                MailKit.Security
                .SecureSocketOptions
                .StartTls
            );

            smtp.Authenticate(
                _config["EmailSettings:Email"],
                _config["EmailSettings:Password"]
            );

            smtp.Send(email);

            smtp.Disconnect(true);
        }

        public void SendGeneralEmail(
            string toEmail,
            string subject,
            string body)
        {
            var email =
                new MimeMessage();

            email.From.Add(
                MailboxAddress.Parse(
                    _config["EmailSettings:Email"]
                )
            );

            email.To.Add(
                MailboxAddress.Parse(
                    toEmail
                )
            );

            email.Subject =
                subject;

            email.Body =
                new TextPart("plain")
                {
                    Text = body
                };

            using var smtp =
                new SmtpClient();

            smtp.Connect(
                "smtp.gmail.com",
                587,
                MailKit.Security
                .SecureSocketOptions
                .StartTls
            );

            smtp.Authenticate(
                _config["EmailSettings:Email"],
                _config["EmailSettings:Password"]
            );

            smtp.Send(email);

            smtp.Disconnect(true);
        }
    }
}
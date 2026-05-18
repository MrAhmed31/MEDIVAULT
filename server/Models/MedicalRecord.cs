namespace server.Models
{
    public class MedicalRecord
    {
        public int Id { get; set; }

        public int UserId { get; set; }

        public string Diagnosis { get; set; }

        public string Prescription { get; set; }

        public string FileUrl { get; set; }

        public DateTime CreatedAt { get; set; }

        public string UploadedBy { get; set; }

        public string UploadedRole { get; set; }
    }
}
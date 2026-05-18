namespace server.DTOs
{
    public class CreateMedicalRecordDto
    {
        public string CNIC { get; set; }

        public string Diagnosis { get; set; }

        public string Prescription { get; set; }

        public string FileUrl { get; set; }

        public string UploadedBy { get; set; }

        public string UploadedRole { get; set; }
    }
}
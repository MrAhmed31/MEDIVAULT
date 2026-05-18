namespace server.Models
{
    public class AccessLog
    {
        public int Id { get; set; }

        public string DoctorName { get; set; }

        public string HospitalName { get; set; }

        public string Specialization { get; set; }

        public int PatientId { get; set; }

        public DateTime AccessTime { get; set; }
    }
}
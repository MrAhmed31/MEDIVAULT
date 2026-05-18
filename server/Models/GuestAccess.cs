namespace server.Models
{
    public class GuestAccess
    {
        public int Id { get; set; }

        public string DoctorName { get; set; }

        public string HospitalName { get; set; }

        public string Specialization { get; set; }

        public string PatientCNIC { get; set; }

        public string PatientName { get; set; }

        public DateTime AccessTime { get; set; }
    }
}
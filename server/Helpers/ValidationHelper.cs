using System.Text.RegularExpressions;

namespace server.Helpers
{
    public static class ValidationHelper
    {
        public static bool IsValidCnic(
            string cnic)
        {
            string pattern =
                @"^\d{5}-\d{7}-\d{1}$";

            return Regex.IsMatch(
                cnic,
                pattern
            );
        }
    }
}